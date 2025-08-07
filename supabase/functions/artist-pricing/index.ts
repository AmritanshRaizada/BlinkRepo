import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PricingTierRequest {
  event_type: 'social' | 'corporate' | 'ticketing';
  date_type: 'normal' | 'special' | 'new_year';
  special_date_id?: string;
  base_price: number;
  currency?: string;
  duration_hours?: number;
  includes?: string[];
  excludes?: string[];
  is_negotiable?: boolean;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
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

    const url = new URL(req.url);
    const pathParts = url.pathname.split('/');
    const artistId = pathParts[pathParts.length - 2]; // Get artist ID from path

    // GET - Fetch pricing tiers
    if (req.method === 'GET') {
      const { data: pricingTiers, error } = await supabaseClient
        .from('pricing_tiers')
        .select(`
          *,
          special_dates (
            id,
            name,
            date_start,
            date_end,
            multiplier
          )
        `)
        .eq('artist_id', artistId)
        .eq('is_active', true)
        .order('event_type')
        .order('date_type');

      if (error) {
        console.error('Error fetching pricing tiers:', error);
        return new Response(
          JSON.stringify({ error: 'Failed to fetch pricing tiers' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ pricing_tiers: pricingTiers || [] }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // POST - Create new pricing tier
    if (req.method === 'POST') {
      // Get the authenticated user
      const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
      
      if (authError || !user) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Verify the user owns this artist profile
      const { data: artistProfile, error: profileError } = await supabaseClient
        .from('artist_profiles')
        .select('id, user_id')
        .eq('id', artistId)
        .eq('user_id', user.id)
        .single();

      if (profileError || !artistProfile) {
        return new Response(
          JSON.stringify({ error: 'Artist profile not found or unauthorized' }),
          { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const pricingData: PricingTierRequest = await req.json();

      // Validate required fields
      if (!pricingData.event_type || !pricingData.date_type || !pricingData.base_price) {
        return new Response(
          JSON.stringify({ error: 'Missing required fields: event_type, date_type, base_price' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Check for existing pricing tier with same event_type and date_type
      const { data: existingTier } = await supabaseClient
        .from('pricing_tiers')
        .select('id')
        .eq('artist_id', artistId)
        .eq('event_type', pricingData.event_type)
        .eq('date_type', pricingData.date_type)
        .eq('is_active', true)
        .single();

      if (existingTier) {
        return new Response(
          JSON.stringify({ error: 'Pricing tier already exists for this event type and date type' }),
          { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Create new pricing tier
      const { data: newTier, error: createError } = await supabaseClient
        .from('pricing_tiers')
        .insert({
          artist_id: artistId,
          event_type: pricingData.event_type,
          date_type: pricingData.date_type,
          special_date_id: pricingData.special_date_id,
          base_price: pricingData.base_price,
          currency: pricingData.currency || 'INR',
          duration_hours: pricingData.duration_hours || 2,
          includes: pricingData.includes || [],
          excludes: pricingData.excludes || [],
          is_negotiable: pricingData.is_negotiable || false,
        })
        .select()
        .single();

      if (createError) {
        console.error('Error creating pricing tier:', createError);
        return new Response(
          JSON.stringify({ error: 'Failed to create pricing tier' }),
          { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      console.log('Pricing tier created:', newTier.id);

      return new Response(
        JSON.stringify({ 
          success: true, 
          pricing_tier: newTier,
          message: 'Pricing tier created successfully'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in artist-pricing function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);