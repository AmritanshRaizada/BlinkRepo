import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { z } from 'zod';
import { Mic2, ArrowLeft, ArrowRight, Check, User, Music, Calendar, Languages, Share2, Camera, DollarSign, Upload, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

import { artistRegistrationSchema } from '@/lib/schemas/auth';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/lib/toast';

type ArtistRegistrationData = z.infer<typeof artistRegistrationSchema>;

const CATEGORIES = [
  'Music', 'Dance', 'Comedy', 'Magic', 'Theater', 'Singing', 
  'DJ', 'Band', 'Stand-up Comedy', 'Classical Music', 'Folk Music', 'Other'
];

const LANGUAGES = [
  'English', 'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi', 
  'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Urdu', 'Other'
];

const ArtistRegistration = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);

  const form = useForm<ArtistRegistrationData>({
    resolver: zodResolver(artistRegistrationSchema),
    defaultValues: {
      stageName: '',
      bio: '',
      categories: [],
      experienceYears: 0,
      languagesSpoken: [],
      socialMediaLinks: {
        instagram: '',
        youtube: '',
        facebook: '',
        twitter: '',
      },
      portfolioImages: [],
      pricingTiers: [],
    },
  });

  const onSubmit = async (data: ArtistRegistrationData) => {
    if (!user) {
      toast.error('You must be logged in to register as an artist');
      return;
    }

    setIsSubmitting(true);
    try {
      // Upload portfolio images
      const portfolioImageUrls: string[] = [];
      if (uploadedImages.length > 0) {
        for (const image of uploadedImages) {
          const fileName = `${user.id}/${Date.now()}-${image.name}`;
          const { error: uploadError } = await supabase.storage
            .from('artist-portfolios')
            .upload(fileName, image);
          
          if (uploadError) {
            console.error('Error uploading image:', uploadError);
            continue;
          }
          
          const { data: { publicUrl } } = supabase.storage
            .from('artist-portfolios')
            .getPublicUrl(fileName);
          
          portfolioImageUrls.push(publicUrl);
        }
      }

      // Create artist profile
      const { data: artistProfile, error: profileError } = await supabase
        .from('artist_profiles')
        .insert({
          user_id: user.id,
          stage_name: data.stageName,
          bio: data.bio,
          categories: data.categories,
          experience_years: data.experienceYears,
          languages_spoken: data.languagesSpoken,
          social_media_links: data.socialMediaLinks || {},
          portfolio_images: portfolioImageUrls,
          portfolio_videos: [],
          is_verified: false,
        })
        .select()
        .single();

      if (profileError) {
        console.error('Error creating artist profile:', profileError);
        toast.error('Failed to create artist profile. Please try again.');
        return;
      }

      // Create pricing tiers
      if (data.pricingTiers && data.pricingTiers.length > 0) {
        const pricingTierInserts = data.pricingTiers.map(tier => ({
          artist_id: artistProfile.id,
          event_type: tier.eventType,
          date_type: tier.dateType,
          base_price: tier.basePrice,
          duration_hours: tier.durationHours,
          includes: tier.includes || [],
          excludes: tier.excludes || [],
          is_negotiable: tier.isNegotiable,
        }));

        const { error: pricingError } = await supabase
          .from('pricing_tiers')
          .insert(pricingTierInserts);

        if (pricingError) {
          console.error('Error creating pricing tiers:', pricingError);
          toast.error('Profile created but failed to set pricing. You can add pricing later.');
        }
      }

      toast.success('Artist profile created successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Unexpected error:', error);
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (uploadedImages.length + files.length > 10) {
      toast.error('Maximum 10 images allowed');
      return;
    }
    setUploadedImages(prev => [...prev, ...files]);
    form.setValue('portfolioImages', [...uploadedImages, ...files]);
  };

  const removeImage = (index: number) => {
    const newImages = uploadedImages.filter((_, i) => i !== index);
    setUploadedImages(newImages);
    form.setValue('portfolioImages', newImages);
  };

  const steps = [
    { number: 1, title: 'Basic Info', icon: User },
    { number: 2, title: 'Categories', icon: Music },
    { number: 3, title: 'Experience', icon: Calendar },
    { number: 4, title: 'Social Media', icon: Share2 },
    { number: 5, title: 'Gallery', icon: Camera },
    { number: 6, title: 'Pricing', icon: DollarSign },
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-muted-foreground">Please sign in to register as an artist</p>
              <Button className="mt-4" onClick={() => navigate('/auth')}>
                Sign In
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/dashboard')}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex items-center gap-3">
              <Mic2 className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Become an Artist</h1>
                <p className="text-purple-100">Share your talent with the world</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.number 
                      ? 'bg-purple-600 border-purple-600 text-white' 
                      : 'border-muted-foreground text-muted-foreground'
                  }`}>
                    {currentStep > step.number ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      currentStep >= step.number ? 'text-purple-600' : 'text-muted-foreground'
                    }`}>
                      Step {step.number}
                    </p>
                    <p className="text-sm text-muted-foreground">{step.title}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`mx-4 h-px flex-1 ${
                      currentStep > step.number ? 'bg-purple-600' : 'bg-muted-foreground/20'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card>
                <CardHeader>
                  <CardTitle>
                    {currentStep === 1 && 'Tell us about yourself'}
                    {currentStep === 2 && 'What type of performances do you offer?'}
                    {currentStep === 3 && 'Your experience and languages'}
                    {currentStep === 4 && 'Connect your social media (optional)'}
                    {currentStep === 5 && 'Upload your portfolio gallery'}
                    {currentStep === 6 && 'Set your pricing tiers'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Step 1: Basic Info */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="stageName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Stage Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your stage name" {...field} />
                            </FormControl>
                            <FormDescription>
                              This is how clients will see you on the platform
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="bio"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Biography</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us about your artistic journey, style, and what makes you unique..."
                                className="min-h-[120px]"
                                {...field} 
                              />
                            </FormControl>
                            <FormDescription>
                              Share your story to help clients understand your style and experience
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {/* Step 2: Categories */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <FormField
                        control={form.control}
                        name="categories"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Performance Categories</FormLabel>
                            <FormDescription>
                              Select all categories that apply to your performances
                            </FormDescription>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                              {CATEGORIES.map((category) => (
                                <div key={category} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={category}
                                    checked={field.value?.includes(category)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        field.onChange([...field.value, category]);
                                      } else {
                                        field.onChange(field.value?.filter((item) => item !== category));
                                      }
                                    }}
                                  />
                                  <Label htmlFor={category} className="text-sm font-normal">
                                    {category}
                                  </Label>
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {field.value?.map((category) => (
                                <Badge key={category} variant="secondary">
                                  {category}
                                </Badge>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {/* Step 3: Experience & Languages */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <FormField
                        control={form.control}
                        name="experienceYears"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Years of Experience</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                min="0" 
                                max="50"
                                placeholder="0"
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormDescription>
                              How many years have you been performing professionally?
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="languagesSpoken"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Languages Spoken</FormLabel>
                            <FormDescription>
                              Select all languages you can perform in
                            </FormDescription>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                              {LANGUAGES.map((language) => (
                                <div key={language} className="flex items-center space-x-2">
                                  <Checkbox
                                    id={language}
                                    checked={field.value?.includes(language)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        field.onChange([...field.value, language]);
                                      } else {
                                        field.onChange(field.value?.filter((item) => item !== language));
                                      }
                                    }}
                                  />
                                  <Label htmlFor={language} className="text-sm font-normal">
                                    {language}
                                  </Label>
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {field.value?.map((language) => (
                                <Badge key={language} variant="outline">
                                  {language}
                                </Badge>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {/* Step 4: Social Media */}
                  {currentStep === 4 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="text-sm text-muted-foreground mb-4">
                        Connect your social media profiles to help clients discover more of your work
                      </div>
                      <FormField
                        control={form.control}
                        name="socialMediaLinks.instagram"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Instagram</FormLabel>
                            <FormControl>
                              <Input placeholder="https://instagram.com/username" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="socialMediaLinks.youtube"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>YouTube</FormLabel>
                            <FormControl>
                              <Input placeholder="https://youtube.com/channel/..." {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="socialMediaLinks.facebook"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Facebook</FormLabel>
                            <FormControl>
                              <Input placeholder="https://facebook.com/username" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="socialMediaLinks.twitter"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Twitter/X</FormLabel>
                            <FormControl>
                              <Input placeholder="https://twitter.com/username" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  {/* Step 5: Gallery Upload */}
                  {currentStep === 5 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="text-sm text-muted-foreground mb-4">
                        Upload up to 10 photos showcasing your work and performances
                      </div>
                      
                      <div className="border-2 border-dashed border-muted rounded-lg p-6">
                        <div className="text-center">
                          <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                          <div className="text-lg font-medium mb-2">Upload Portfolio Images</div>
                          <div className="text-sm text-muted-foreground mb-4">
                            Choose up to 10 high-quality images that showcase your talent
                          </div>
                          <Input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="portfolio-upload"
                          />
                          <Label htmlFor="portfolio-upload">
                            <Button type="button" variant="outline" asChild>
                              <span>
                                <Camera className="w-4 h-4 mr-2" />
                                Choose Images
                              </span>
                            </Button>
                          </Label>
                        </div>
                      </div>

                      {uploadedImages.length > 0 && (
                        <div className="space-y-4">
                          <div className="text-sm font-medium">
                            Uploaded Images ({uploadedImages.length}/10)
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {uploadedImages.map((image, index) => (
                              <div key={index} className="relative group">
                                <div className="aspect-square rounded-lg overflow-hidden border bg-muted">
                                  <img
                                    src={URL.createObjectURL(image)}
                                    alt={`Portfolio ${index + 1}`}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="sm"
                                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => removeImage(index)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Step 6: Pricing Tiers */}
                  {currentStep === 6 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="text-sm text-muted-foreground mb-4">
                        Set your pricing for different event types and date categories
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="pricingTiers"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Pricing Tiers</FormLabel>
                            <FormDescription>
                              Set different prices for various event types and date categories
                            </FormDescription>
                            
                            <div className="space-y-4">
                              {[
                                { eventType: 'social', dateType: 'normal', label: 'Social Events - Normal Days' },
                                { eventType: 'social', dateType: 'special', label: 'Social Events - Special Dates' },
                                { eventType: 'social', dateType: 'new_year', label: 'Social Events - New Year' },
                                { eventType: 'corporate', dateType: 'normal', label: 'Corporate Events - Normal Days' },
                                { eventType: 'corporate', dateType: 'special', label: 'Corporate Events - Special Dates' },
                                { eventType: 'corporate', dateType: 'new_year', label: 'Corporate Events - New Year' },
                                { eventType: 'ticketing', dateType: 'normal', label: 'Ticketed Events - Normal Days' },
                                { eventType: 'ticketing', dateType: 'special', label: 'Ticketed Events - Special Dates' },
                                { eventType: 'ticketing', dateType: 'new_year', label: 'Ticketed Events - New Year' },
                              ].map((tier, index) => {
                                const existingTier = field.value?.find(
                                  t => t.eventType === tier.eventType && t.dateType === tier.dateType
                                );
                                
                                return (
                                  <Card key={`${tier.eventType}-${tier.dateType}`} className="p-4">
                                    <div className="flex items-center justify-between mb-3">
                                      <Label className="font-medium">{tier.label}</Label>
                                      <Checkbox
                                        checked={!!existingTier}
                                        onCheckedChange={(checked) => {
                                          if (checked) {
                                            const newTier = {
                                              eventType: tier.eventType as 'social' | 'corporate' | 'ticketing',
                                              dateType: tier.dateType as 'normal' | 'special' | 'new_year',
                                              basePrice: 0,
                                              durationHours: 2,
                                              includes: [],
                                              excludes: [],
                                              isNegotiable: false,
                                            };
                                            field.onChange([...(field.value || []), newTier]);
                                          } else {
                                            field.onChange(
                                              field.value?.filter(
                                                t => !(t.eventType === tier.eventType && t.dateType === tier.dateType)
                                              ) || []
                                            );
                                          }
                                        }}
                                      />
                                    </div>
                                    
                                    {existingTier && (
                                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                          <Label className="text-sm">Base Price (₹)</Label>
                                          <Input
                                            type="number"
                                            min="1"
                                            placeholder="0"
                                            value={existingTier.basePrice}
                                            onChange={(e) => {
                                              const price = parseInt(e.target.value) || 0;
                                              const updatedTiers = field.value?.map(t =>
                                                t.eventType === tier.eventType && t.dateType === tier.dateType
                                                  ? { ...t, basePrice: price }
                                                  : t
                                              ) || [];
                                              field.onChange(updatedTiers);
                                            }}
                                          />
                                        </div>
                                        <div>
                                          <Label className="text-sm">Duration (Hours)</Label>
                                          <Input
                                            type="number"
                                            min="1"
                                            placeholder="2"
                                            value={existingTier.durationHours}
                                            onChange={(e) => {
                                              const hours = parseInt(e.target.value) || 2;
                                              const updatedTiers = field.value?.map(t =>
                                                t.eventType === tier.eventType && t.dateType === tier.dateType
                                                  ? { ...t, durationHours: hours }
                                                  : t
                                              ) || [];
                                              field.onChange(updatedTiers);
                                            }}
                                          />
                                        </div>
                                        <div className="flex items-center space-x-2 pt-6">
                                          <Checkbox
                                            id={`negotiable-${tier.eventType}-${tier.dateType}`}
                                            checked={existingTier.isNegotiable}
                                            onCheckedChange={(checked) => {
                                              const updatedTiers = field.value?.map(t =>
                                                t.eventType === tier.eventType && t.dateType === tier.dateType
                                                  ? { ...t, isNegotiable: !!checked }
                                                  : t
                                              ) || [];
                                              field.onChange(updatedTiers);
                                            }}
                                          />
                                          <Label 
                                            htmlFor={`negotiable-${tier.eventType}-${tier.dateType}`}
                                            className="text-sm"
                                          >
                                            Negotiable
                                          </Label>
                                        </div>
                                      </div>
                                    )}
                                  </Card>
                                );
                              })}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>
                  )}

                  <Separator />

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 1}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>
                    
                    {currentStep < 6 ? (
                      <Button type="button" onClick={nextStep}>
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Creating Profile...' : 'Complete Registration'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default ArtistRegistration;