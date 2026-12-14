import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Image, Video, FileText } from "lucide-react";

interface MediaBrandingStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function MediaBrandingStep({ data, updateData }: MediaBrandingStepProps) {
  const [formData, setFormData] = useState({
    logo_url: data.logo_url || '',
    gallery_images: data.gallery_images || [],
    video_links: data.video_links || '',
    brochure_pdf: data.brochure_pdf || ''
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-wellness-sage-dark mb-2">Media & Branding</h2>
        <p className="text-muted-foreground">
          Upload your visual assets to create an engaging profile for your retreat.
        </p>
      </div>

      {/* Logo Upload */}
      <Card className="p-6 border-dashed border-2 border-wellness-sage-light hover:border-wellness-sage transition-colors">
        <div className="text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-wellness-sage-light rounded-full flex items-center justify-center">
            <Upload className="w-6 h-6 text-wellness-sage" />
          </div>
          <div>
            <Label className="text-lg font-medium text-wellness-sage-dark">Organization Logo</Label>
            <p className="text-sm text-muted-foreground mt-1">
              Upload your logo (PNG, JPG, SVG - Recommended: 300x300px minimum)
            </p>
          </div>
          <Input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleChange('logo_url', file.name);
              }
            }}
            className="max-w-md mx-auto"
          />
          {formData.logo_url && (
            <div className="text-sm text-wellness-sage">
              📷 {formData.logo_url}
            </div>
          )}
        </div>
      </Card>

      {/* Gallery Images */}
      <Card className="p-6 border-dashed border-2 border-wellness-sage-light hover:border-wellness-sage transition-colors">
        <div className="text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-wellness-sage-light rounded-full flex items-center justify-center">
            <Image className="w-6 h-6 text-wellness-sage" />
          </div>
          <div>
            <Label className="text-lg font-medium text-wellness-sage-dark">Gallery Images *</Label>
            <p className="text-sm text-muted-foreground mt-1">
              Upload multiple high-quality photos showcasing your retreat, facilities, and activities
            </p>
          </div>
          <Input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              const fileNames = files.map(file => file.name);
              handleChange('gallery_images', fileNames);
            }}
            className="max-w-md mx-auto"
          />
          {formData.gallery_images.length > 0 && (
            <div className="text-sm text-wellness-sage">
              📷 {formData.gallery_images.length} images uploaded
            </div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Video Links */}
        <div className="space-y-2">
          <Label htmlFor="video_links" className="flex items-center gap-2">
            <Video className="w-4 h-4" />
            Video Links
          </Label>
          <Textarea
            id="video_links"
            value={formData.video_links}
            onChange={(e) => handleChange('video_links', e.target.value)}
            placeholder="Enter YouTube, Vimeo, or other video URLs (one per line)"
            rows={4}
          />
          <p className="text-xs text-muted-foreground">
            Add promotional videos, virtual tours, or testimonials to showcase your retreat experience.
          </p>
        </div>

        {/* Brochure Upload */}
        <Card className="p-4 border-dashed border-2 border-wellness-sage-light hover:border-wellness-sage transition-colors">
          <div className="text-center space-y-3">
            <div className="mx-auto w-10 h-10 bg-wellness-sage-light rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-wellness-sage" />
            </div>
            <div>
              <Label className="text-sm font-medium text-wellness-sage-dark">Brochure/Catalog</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Upload a PDF brochure or catalog (Max 20MB)
              </p>
            </div>
            <Input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleChange('brochure_pdf', file.name);
                }
              }}
              className="max-w-full"
            />
            {formData.brochure_pdf && (
              <div className="text-xs text-wellness-sage">
                📄 {formData.brochure_pdf}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Media Guidelines */}
      <Card className="p-6 bg-wellness-earth-light bg-opacity-20 border-wellness-earth">
        <h3 className="font-semibold text-wellness-sage-dark mb-3">Media Guidelines & Best Practices</h3>
        <div className="space-y-3 text-sm text-wellness-sage-dark">
          <div>
            <strong>Photos:</strong>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1 text-muted-foreground">
              <li>High resolution (minimum 1200px wide)</li>
              <li>Good lighting and clear composition</li>
              <li>Showcase diverse aspects: facilities, activities, nature, accommodations</li>
              <li>Include people enjoying activities (with proper permissions)</li>
            </ul>
          </div>
          <div>
            <strong>Videos:</strong>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1 text-muted-foreground">
              <li>Keep videos between 1-3 minutes for optimal engagement</li>
              <li>Include captions or subtitles when possible</li>
              <li>Show the complete retreat experience</li>
            </ul>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-wellness-sage-light bg-opacity-10 border-wellness-sage-light">
        <p className="text-sm text-wellness-sage-dark">
          <strong>Important:</strong> All media should accurately represent your retreat. 
          High-quality visuals significantly impact booking decisions and help set proper expectations.
        </p>
      </Card>
    </div>
  );
}