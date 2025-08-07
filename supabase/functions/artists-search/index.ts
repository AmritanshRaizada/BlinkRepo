import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface SearchFilters {
  search?: string;
  location?: string;
  categories?: string[];
  min_rating?: number;
  min_experience?: number;
  max_experience?: number;
  is_verified?: boolean;
  is_featured?: boolean;
  limit?: number;
  offset?: number;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    const url = new URL(req.url);
    const searchParams = url.searchParams;

    const filters: SearchFilters = {
      search: searchParams.get('search') || undefined,
      location: searchParams.get('location') || undefined,
      categories: searchParams.get('categories')?.split(',') || undefined,
      min_rating: searchParams.get('min_rating') ? parseFloat(searchParams.get('min_rating')!) : undefined,
      min_experience: searchParams.get('min_experience') ? parseInt(searchParams.get('min_experience')!) : undefined,
      max_experience: searchParams.get('max_experience') ? parseInt(searchParams.get('max_experience')!) : undefined,
      is_verified: searchParams.get('is_verified') === 'true' ? true : undefined,
      is_featured: searchParams.get('is_featured') === 'true' ? true : undefined,
      limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20,
      offset: searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : 0,
    };

    console.log('Search filters:', filters);

    // Build the query
    let query = supabaseClient
      .from('artist_profiles')
      .select(`
        id,
        stage_name,
        bio,
        categories,
        experience_years,
        portfolio_images,
        average_rating,
        total_bookings,
        is_verified,
        is_featured,
        performance_requirements,
        travel_radius,
        languages_spoken,
        created_at,
        users!inner(
          id,
          name,
          location,
          profile_image
        )
      `);

    // Apply filters
    if (filters.search) {
      query = query.or(`stage_name.ilike.%${filters.search}%, bio.ilike.%${filters.search}%`);
    }

    if (filters.location) {
      query = query.filter('users.location', 'ilike', `%${filters.location}%`);
    }

    if (filters.categories && filters.categories.length > 0) {
      query = query.overlaps('categories', filters.categories);
    }

    if (filters.min_rating !== undefined) {
      query = query.gte('average_rating', filters.min_rating);
    }

    if (filters.min_experience !== undefined) {
      query = query.gte('experience_years', filters.min_experience);
    }

    if (filters.max_experience !== undefined) {
      query = query.lte('experience_years', filters.max_experience);
    }

    if (filters.is_verified !== undefined) {
      query = query.eq('is_verified', filters.is_verified);
    }

    if (filters.is_featured !== undefined) {
      query = query.eq('is_featured', filters.is_featured);
    }

    // Add pagination and ordering
    query = query
      .order('is_featured', { ascending: false })
      .order('average_rating', { ascending: false })
      .order('total_bookings', { ascending: false })
      .range(filters.offset!, filters.offset! + filters.limit! - 1);

    const { data: artists, error } = await query;

    if (error) {
      console.error('Search error:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to search artists' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get total count for pagination
    const { count, error: countError } = await supabaseClient
      .from('artist_profiles')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error('Count error:', countError);
    }

    console.log(`Found ${artists?.length || 0} artists`);

    return new Response(
      JSON.stringify({
        artists: artists || [],
        total: count || 0,
        limit: filters.limit,
        offset: filters.offset,
        has_more: (filters.offset! + filters.limit!) < (count || 0)
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in artists-search function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

serve(handler);