import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Globe, Star, Search, TrendingUp } from "lucide-react";

interface WebsiteEstablishmentStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function WebsiteEstablishmentStep({ data, updateData }: WebsiteEstablishmentStepProps) {
  const [formData, setFormData] = useState({
    profile_status: data.profile_status || 'pending',
    seo_title: data.seo_title || '',
    seo_description: data.seo_description || '',
    slug_url: data.slug_url || '',
    featured_retreat: data.featured_retreat || false,
    ranking_priority: data.ranking_priority || 'medium'
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  // Auto-generate slug from organization name if available
  const generateSlug = () => {
    // This would normally use the organization name from earlier steps
    const orgName = "your-retreat-name"; // Placeholder
    const slug = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    handleChange('slug_url', slug);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-wellness-sage-dark mb-2">Website Establishment</h2>
        <p className="text-muted-foreground">
          Configure your public profile settings and SEO optimization for maximum visibility.
        </p>
      </div>

      {/* Profile Status */}
      <Card className="p-6 bg-wellness-earth-light bg-opacity-20 border-wellness-earth">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-wellness-sage-light rounded-full flex items-center justify-center">
            <Globe className="w-4 h-4 text-wellness-sage" />
          </div>
          <div>
            <h3 className="font-semibold text-wellness-sage-dark">Profile Status</h3>
            <p className="text-sm text-muted-foreground">
              Your profile will be reviewed before going live
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-yellow-100 rounded-lg border border-yellow-200">
            <div className="text-yellow-600 font-medium text-sm">Pending</div>
            <div className="text-xs text-muted-foreground mt-1">Under Review</div>
          </div>
          <div className="p-3 bg-green-100 rounded-lg border border-green-200">
            <div className="text-green-600 font-medium text-sm">Approved</div>
            <div className="text-xs text-muted-foreground mt-1">Ready to Publish</div>
          </div>
          <div className="p-3 bg-blue-100 rounded-lg border border-blue-200">
            <div className="text-blue-600 font-medium text-sm">Live</div>
            <div className="text-xs text-muted-foreground mt-1">Publicly Visible</div>
          </div>
        </div>
      </Card>

      {/* SEO Settings */}
      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-2">
          <Label htmlFor="seo_title" className="flex items-center gap-2">
            <Search className="w-4 h-4" />
            SEO Title *
          </Label>
          <Input
            id="seo_title"
            value={formData.seo_title}
            onChange={(e) => handleChange('seo_title', e.target.value)}
            placeholder="Best Yoga Retreat in Bali | 7-Day Mindfulness Experience"
            maxLength={60}
          />
          <p className="text-xs text-muted-foreground">
            {formData.seo_title.length}/60 characters - This appears in search results
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="seo_description">SEO Meta Description *</Label>
          <Textarea
            id="seo_description"
            value={formData.seo_description}
            onChange={(e) => handleChange('seo_description', e.target.value)}
            placeholder="Join our transformative 7-day yoga and mindfulness retreat in beautiful Bali. Expert instructors, organic meals, stunning accommodations. Book your wellness journey today."
            rows={3}
            maxLength={160}
          />
          <p className="text-xs text-muted-foreground">
            {formData.seo_description.length}/160 characters - This appears in search result descriptions
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug_url">URL Slug *</Label>
          <div className="flex gap-2">
            <div className="flex items-center px-3 py-2 bg-muted rounded-l-md border border-r-0 text-sm text-muted-foreground">
              wellnessretreat.com/
            </div>
            <Input
              id="slug_url"
              value={formData.slug_url}
              onChange={(e) => handleChange('slug_url', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
              placeholder="bali-yoga-mindfulness-retreat"
              className="rounded-l-none"
            />
            {/* <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={generateSlug}
              className="shrink-0"
            >
              Auto
            </Button> */}
          </div>
          <p className="text-xs text-muted-foreground">
            This will be your retreat's public URL. Use lowercase letters, numbers, and hyphens only.
          </p>
        </div>
      </div>

      {/* Visibility Settings */}
      <Card className="p-6">
        <h3 className="font-semibold text-wellness-sage-dark mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Visibility & Ranking
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="featured_retreat"
              checked={formData.featured_retreat}
              onCheckedChange={(checked) => handleChange('featured_retreat', checked)}
            />
            <div>
              <Label
                htmlFor="featured_retreat"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
              >
                <Star className="w-4 h-4" />
                Apply for Featured Retreat Status
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Featured retreats appear prominently on the platform (subject to review)
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ranking_priority">Search Ranking Priority</Label>
            <Select value={formData.ranking_priority} onValueChange={(value) => handleChange('ranking_priority', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select priority level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Standard Listing</SelectItem>
                <SelectItem value="medium">Enhanced Visibility</SelectItem>
                <SelectItem value="high">Premium Placement</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Higher priority listings appear first in search results and category pages
            </p>
          </div>
        </div>
      </Card>

      {/* SEO Tips */}
      <Card className="p-6 bg-wellness-sage-light bg-opacity-10 border-wellness-sage-light">
        <h3 className="font-semibold text-wellness-sage-dark mb-3">SEO Optimization Tips</h3>
        <div className="space-y-3 text-sm">
          <div>
            <h4 className="font-medium text-wellness-sage">Title Best Practices:</h4>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1 text-muted-foreground">
              <li>Include your main keyword and location</li>
              <li>Keep under 60 characters</li>
              <li>Make it compelling and clickable</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-wellness-sage">Description Tips:</h4>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1 text-muted-foreground">
              <li>Summarize your unique value proposition</li>
              <li>Include relevant keywords naturally</li>
              <li>Add a clear call-to-action</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Launch Checklist */}
      <Card className="p-6 bg-gradient-card shadow-card-wellness">
        <h3 className="font-semibold text-wellness-sage-dark mb-4">Pre-Launch Checklist</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span>Organization information completed</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span>Legal documents uploaded</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span>Program details configured</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-4 h-4 rounded-full bg-yellow-500 flex items-center justify-center">
              <span className="text-white text-xs">!</span>
            </div>
            <span>SEO settings optimized</span>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-wellness-sage bg-opacity-10 border-wellness-sage">
        <p className="text-sm text-wellness-sage-dark">
          <strong>Ready to Launch:</strong> Once you complete this step, your retreat profile 
          will be submitted for review. Our team will verify your information and activate 
          your listing within 2-5 business days.
        </p>
      </Card>
    </div>
  );
}