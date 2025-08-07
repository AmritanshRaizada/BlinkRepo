import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface BookingRequest {
  artist_id: string;
  pricing_tier_id: string;
  event_date: string;
  event_time: string;
  duration_hours: number;
  venue_address: string;
  special_requirements?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const bookingData: BookingRequest = await req.json();

    // Validate required fields
    if (!bookingData.artist_id || !bookingData.pricing_tier_id || !bookingData.event_date || 
        !bookingData.event_time || !bookingData.duration_hours || !bookingData.venue_address) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get pricing tier details
    const { data: pricingTier, error: pricingError } = await supabaseClient
      .from('pricing_tiers')
      .select('*')
      .eq('id', bookingData.pricing_tier_id)
      .eq('artist_id', bookingData.artist_id)
      .eq('is_active', true)
      .single();

    if (pricingError || !pricingTier) {
      return new Response(
        JSON.stringify({ error: 'Pricing tier not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Calculate total amount based on duration and pricing
    const baseAmount = pricingTier.base_price;
    const hourlyRate = baseAmount / pricingTier.duration_hours;
    const totalAmount = hourlyRate * bookingData.duration_hours;

    // Check for date conflicts (simplified check)
    const { data: existingBookings } = await supabaseClient
      .from('bookings')
      .select('id')
      .eq('artist_id', bookingData.artist_id)
      .eq('event_date', bookingData.event_date)
      .in('booking_status', ['confirmed', 'pending']);

    if (existingBookings && existingBookings.length > 0) {
      return new Response(
        JSON.stringify({ error: 'Artist is not available on this date' }),
        { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create booking
    const { data: booking, error: bookingError } = await supabaseClient
      .from('bookings')
      .insert({
        client_id: user.id,
        artist_id: bookingData.artist_id,
        pricing_tier_id: bookingData.pricing_tier_id,
        event_date: bookingData.event_date,
        event_time: bookingData.event_time,
        duration_hours: bookingData.duration_hours,
        venue_address: bookingData.venue_address,
        total_amount: totalAmount,
        special_requirements: bookingData.special_requirements,
        booking_status: 'pending',
        payment_status: 'pending'
      })
      .select()
      .single();

    if (bookingError) {
      console.error('Error creating booking:', bookingError);
      return new Response(
        JSON.stringify({ error: 'Failed to create booking' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Booking created:', booking.id);

    return new Response(
      JSON.stringify({
        success: true,
        booking: booking,
        total_amount: totalAmount,
        message: 'Booking created successfully'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in booking-create function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);