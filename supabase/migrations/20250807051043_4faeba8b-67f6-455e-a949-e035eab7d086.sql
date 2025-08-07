-- Remove foreign key constraint on artist_profiles.user_id since we reference auth.users directly
ALTER TABLE artist_profiles DROP CONSTRAINT IF EXISTS artist_profiles_user_id_fkey;

-- Drop the users table since we're using Supabase Auth
DROP TABLE IF EXISTS users CASCADE;