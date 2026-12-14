import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Star, Plus, X, MessageSquare, Users } from "lucide-react";

interface ReviewsCommunityStepProps {
  data: any;
  updateData: (data: any) => void;
}

interface Testimonial {
  guest_name: string;
  review_text: string;
  rating: number;
  program_attended: string;
}

interface SocialLink {
  platform: string;
  url: string;
}

export function ReviewsCommunityStep({ data, updateData }: ReviewsCommunityStepProps) {
  // Convert social_links to array format if it's an object (for backward compatibility)
  const normalizeSocialLinks = (links: any) => {
    if (!links) return [{ platform: '', url: '' }];
    if (Array.isArray(links)) return links;
    // Convert object format to array format
    return Object.entries(links).map(([platform, url]) => ({ 
      platform, 
      url: url as string 
    }));
  };

  const [formData, setFormData] = useState({
    testimonials: data.testimonials || [{ guest_name: '', review_text: '', rating: 5, program_attended: '' }],
    average_rating: data.average_rating || '',
    social_links: normalizeSocialLinks(data.social_links),
    community_groups: data.community_groups || ''
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  const addTestimonial = () => {
    const newTestimonials = [...formData.testimonials, { guest_name: '', review_text: '', rating: 5, program_attended: '' }];
    handleChange('testimonials', newTestimonials);
  };

  const removeTestimonial = (index: number) => {
    const newTestimonials = formData.testimonials.filter((_: any, i: number) => i !== index);
    handleChange('testimonials', newTestimonials);
  };

  const updateTestimonial = (index: number, field: keyof Testimonial, value: any) => {
    const newTestimonials = formData.testimonials.map((item: Testimonial, i: number) => 
      i === index ? { ...item, [field]: value } : item
    );
    handleChange('testimonials', newTestimonials);
  };

  const addSocialLink = () => {
    const newLinks = [...formData.social_links, { platform: '', url: '' }];
    handleChange('social_links', newLinks);
  };

  const removeSocialLink = (index: number) => {
    const newLinks = formData.social_links.filter((_: any, i: number) => i !== index);
    handleChange('social_links', newLinks);
  };

  const updateSocialLink = (index: number, field: 'platform' | 'url', value: string) => {
    const newLinks = formData.social_links.map((item: SocialLink, i: number) => 
      i === index ? { ...item, [field]: value } : item
    );
    handleChange('social_links', newLinks);
  };

  const socialPlatforms = ['Instagram', 'Facebook', 'YouTube', 'LinkedIn', 'Twitter', 'TikTok', 'Website'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-wellness-sage-dark mb-2">Reviews & Community</h2>
        <p className="text-muted-foreground">
          Showcase testimonials and build community connections for your retreat.
        </p>
      </div>

      {/* Average Rating */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="average_rating" className="flex items-center gap-2">
            <Star className="w-4 h-4" />
            Current Average Rating
          </Label>
          <Input
            id="average_rating"
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={formData.average_rating}
            onChange={(e) => handleChange('average_rating', e.target.value)}
            placeholder="4.8"
          />
          <p className="text-xs text-muted-foreground">
            If you have existing reviews from other platforms (optional)
          </p>
        </div>
      </div>

      {/* Testimonials */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label className="text-lg font-medium text-wellness-sage-dark flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Guest Testimonials
          </Label>
          <Button
            onClick={addTestimonial}
            variant="outline"
            size="sm"
            className="border-wellness-sage text-wellness-sage hover:bg-wellness-sage hover:text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Testimonial
          </Button>
        </div>

        {formData.testimonials.map((testimonial: Testimonial, index: number) => (
          <Card key={index} className="p-6 bg-gradient-card shadow-card-wellness">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-medium text-wellness-sage-dark">Testimonial {index + 1}</h4>
              {formData.testimonials.length > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeTestimonial(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`guest_name_${index}`}>Guest Name</Label>
                <Input
                  id={`guest_name_${index}`}
                  value={testimonial.guest_name}
                  onChange={(e) => updateTestimonial(index, 'guest_name', e.target.value)}
                  placeholder="e.g., Sarah M."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`program_${index}`}>Program Attended</Label>
                <Input
                  id={`program_${index}`}
                  value={testimonial.program_attended}
                  onChange={(e) => updateTestimonial(index, 'program_attended', e.target.value)}
                  placeholder="e.g., 7-Day Mindfulness Retreat"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`rating_${index}`}>Rating (1-5)</Label>
                <Input
                  id={`rating_${index}`}
                  type="number"
                  min="1"
                  max="5"
                  value={testimonial.rating}
                  onChange={(e) => updateTestimonial(index, 'rating', parseInt(e.target.value))}
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label htmlFor={`review_${index}`}>Review Text</Label>
                <Textarea
                  id={`review_${index}`}
                  value={testimonial.review_text}
                  onChange={(e) => updateTestimonial(index, 'review_text', e.target.value)}
                  placeholder="Share the guest's experience and feedback..."
                  rows={4}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Social Media Links */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label className="text-lg font-medium text-wellness-sage-dark">
            Social Media Presence
          </Label>
          <Button
            onClick={addSocialLink}
            variant="outline"
            size="sm"
            className="border-wellness-sage text-wellness-sage hover:bg-wellness-sage hover:text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Platform
          </Button>
        </div>

        {formData.social_links.map((link: SocialLink, index: number) => (
          <Card key={index} className="p-4 bg-gradient-card">
            <div className="flex justify-between items-start mb-3">
              <h4 className="font-medium text-wellness-sage-dark">Social Link {index + 1}</h4>
              {formData.social_links.length > 1 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeSocialLink(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`platform_${index}`}>Platform</Label>
                <select
                  id={`platform_${index}`}
                  value={link.platform}
                  onChange={(e) => updateSocialLink(index, 'platform', e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-md text-sm focus:ring-2 focus:ring-wellness-sage"
                >
                  <option value="">Select platform</option>
                  {socialPlatforms.map(platform => (
                    <option key={platform} value={platform.toLowerCase()}>{platform}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`url_${index}`}>URL</Label>
                <Input
                  id={`url_${index}`}
                  value={link.url}
                  onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                  placeholder="https://instagram.com/yourretreat"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Community Groups */}
      <div className="space-y-2">
        <Label htmlFor="community_groups" className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          Community Groups
        </Label>
        <Textarea
          id="community_groups"
          value={formData.community_groups}
          onChange={(e) => handleChange('community_groups', e.target.value)}
          placeholder="WhatsApp group links, Telegram channels, private Facebook groups, etc. (one per line)"
          rows={3}
        />
        <p className="text-xs text-muted-foreground">
          Links to community groups where guests can connect before/after retreats
        </p>
      </div>

      <Card className="p-4 bg-wellness-sage-light bg-opacity-10 border-wellness-sage-light">
        <p className="text-sm text-wellness-sage-dark">
          <strong>Important:</strong> Authentic testimonials and active social media presence 
          significantly boost credibility and bookings. Consider reaching out to past guests 
          for genuine reviews.
        </p>
      </Card>
    </div>
  );
}