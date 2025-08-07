-- Create storage bucket for artist portfolios
INSERT INTO storage.buckets (id, name, public) VALUES ('artist-portfolios', 'artist-portfolios', true);

-- Create policies for artist portfolio uploads
CREATE POLICY "Artists can view all portfolio images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'artist-portfolios');

CREATE POLICY "Authenticated users can upload their own portfolio images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'artist-portfolios' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own portfolio images" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'artist-portfolios' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own portfolio images" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'artist-portfolios' AND auth.uid()::text = (storage.foldername(name))[1]);