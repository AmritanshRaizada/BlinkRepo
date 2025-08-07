import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ArtistRegistrationRequest {
  stage_name: string;
  bio: string;
  categories: string[];
  experience_years: number;
  performance_requirements?: string;
  travel_radius?: number;
  languages_spoken?: string[];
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

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const {
      stage_name,
      bio,
      categories,
      experience_years,
      performance_requirements,
      travel_radius,
      languages_spoken
    }: ArtistRegistrationRequest = await req.json();

    // Validate required fields
    if (!stage_name || !bio || !categories || categories.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: stage_name, bio, categories' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check if user already has an artist profile
    const { data: existingProfile } = await supabaseClient
      .from('artist_profiles')
      .select('id')
      .eq('user_id', user.id)
      .single();

    if (existingProfile) {
      return new Response(
        JSON.stringify({ error: 'User already has an artist profile' }),
        { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create artist profile
    const { data: artistProfile, error: profileError } = await supabaseClient
      .from('artist_profiles')
      .insert({
        user_id: user.id,
        stage_name,
        bio,
        categories,
        experience_years: experience_years || 0,
        performance_requirements,
        travel_radius: travel_radius || 50,
        languages_spoken: languages_spoken || []
      })
      .select()
      .single();

    if (profileError) {
      console.error('Profile creation error:', profileError);
      return new Response(
        JSON.stringify({ error: 'Failed to create artist profile' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Award 1000 bonus points for artist registration
    const { error: pointsError } = await supabaseClient
      .from('users')
      .update({ points_balance: (user.user_metadata?.points_balance || 1000) + 1000 })
      .eq('id', user.id);

    if (pointsError) {
      console.error('Points update error:', pointsError);
    }

    console.log('Artist profile created successfully:', artistProfile.id);

    return new Response(
      JSON.stringify({ 
        success: true, 
        artist_profile: artistProfile,
        message: 'Artist profile created successfully! You earned 1000 bonus points.'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in artist-register function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);