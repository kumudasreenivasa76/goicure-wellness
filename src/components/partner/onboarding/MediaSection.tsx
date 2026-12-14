import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, X, Image, Camera } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { RetreatMedia } from "@/types/retreatOnboarding";
import { uploadRetreatImage, uploadErrorMessage } from "@/lib/retreatImages";

interface MediaSectionProps {
  data: RetreatMedia;
  updateData: (updates: Partial<RetreatMedia>) => void;
}

export const MediaSection = ({ data, updateData }: MediaSectionProps) => {
  const [uploading, setUploading] = useState<string | null>(null);
  const heroInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const experienceInputRef = useRef<HTMLInputElement>(null);
  const accommodationInputRef = useRef<HTMLInputElement>(null);
  const foodInputRef = useRef<HTMLInputElement>(null);
  const locationInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (
    files: FileList | null,
    field: keyof RetreatMedia,
    single = false
  ) => {
    if (!files || files.length === 0) return;

    setUploading(field);
    const uploadedUrls: string[] = [];

    try {
      for (const file of Array.from(files)) {
        const publicUrl = await uploadRetreatImage(file, `retreats/${field}`);

        uploadedUrls.push(publicUrl);
      }

      if (single) {
        updateData({ [field]: uploadedUrls[0] });
      } else {
        const currentUrls = data[field] as string[];
        updateData({ [field]: [...currentUrls, ...uploadedUrls] });
      }
      toast.success(`${uploadedUrls.length} image(s) uploaded`);
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(uploadErrorMessage(error));
    } finally {
      setUploading(null);
    }
  };

  const removeImage = (field: keyof RetreatMedia, index?: number) => {
    if (typeof index === "number") {
      const currentUrls = data[field] as string[];
      updateData({ [field]: currentUrls.filter((_, i) => i !== index) });
    } else {
      updateData({ [field]: "" });
    }
  };

  const PhotoGrid = ({ 
    photos, 
    field,
    min = 0
  }: { 
    photos: string[]; 
    field: keyof RetreatMedia;
    min?: number;
  }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {photos.map((photo, idx) => (
        <div key={idx} className="relative group aspect-video rounded-lg overflow-hidden border">
          <img src={photo} alt="" className="w-full h-full object-cover" />
          <button
            onClick={() => removeImage(field, idx)}
            className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
      {photos.length < min && (
        <div className="text-xs text-muted-foreground p-2">
          {min - photos.length} more required
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">Photos & Media</h2>
        <p className="text-muted-foreground">Upload high-quality images to showcase your retreat</p>
      </div>

      {/* Hero Image */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Hero Image *</CardTitle>
          <CardDescription>Main banner image (Landscape, 16:9 recommended)</CardDescription>
        </CardHeader>
        <CardContent>
          <input
            ref={heroInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files, "hero_image", true)}
          />
          {data.hero_image ? (
            <div className="relative group aspect-video max-w-xl rounded-lg overflow-hidden border">
              <img src={data.hero_image} alt="Hero" className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage("hero_image")}
                className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Button
              variant="outline"
              onClick={() => heroInputRef.current?.click()}
              disabled={uploading === "hero_image"}
              className="h-32 w-full max-w-xl border-dashed"
            >
              <div className="flex flex-col items-center gap-2">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span>{uploading === "hero_image" ? "Uploading..." : "Upload Hero Image"}</span>
              </div>
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Gallery Images */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Retreat Gallery</CardTitle>
          <CardDescription>10-15 images showcasing your retreat</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleUpload(e.target.files, "gallery_images")}
          />
          <Button
            variant="outline"
            onClick={() => galleryInputRef.current?.click()}
            disabled={uploading === "gallery_images"}
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            {uploading === "gallery_images" ? "Uploading..." : "Add Gallery Images"}
          </Button>
          {data.gallery_images.length > 0 && (
            <PhotoGrid photos={data.gallery_images} field="gallery_images" />
          )}
        </CardContent>
      </Card>

      {/* Category-Based Photos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold leading-snug tracking-normal text-neutral-900">Category-Based Photos</CardTitle>
          <CardDescription>Organize photos by category for better presentation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Retreat Experience */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <Label className="font-medium">Retreat Experience</Label>
                <p className="text-xs text-muted-foreground">Yoga sessions, meditation, group activities (Min: 3)</p>
              </div>
              <input
                ref={experienceInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleUpload(e.target.files, "retreat_experience_photos")}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => experienceInputRef.current?.click()}
                disabled={uploading === "retreat_experience_photos"}
              >
                <Camera className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <PhotoGrid photos={data.retreat_experience_photos} field="retreat_experience_photos" min={3} />
          </div>

          {/* Accommodation */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <Label className="font-medium">Accommodation</Label>
                <p className="text-xs text-muted-foreground">Exterior, common areas (Min: 3)</p>
              </div>
              <input
                ref={accommodationInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleUpload(e.target.files, "accommodation_photos")}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => accommodationInputRef.current?.click()}
                disabled={uploading === "accommodation_photos"}
              >
                <Camera className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <PhotoGrid photos={data.accommodation_photos} field="accommodation_photos" min={3} />
          </div>

          {/* Food & Dining */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <Label className="font-medium">Food & Dining</Label>
                <p className="text-xs text-muted-foreground">Meals, dining setup (Min: 2)</p>
              </div>
              <input
                ref={foodInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleUpload(e.target.files, "food_dining_photos")}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => foodInputRef.current?.click()}
                disabled={uploading === "food_dining_photos"}
              >
                <Camera className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <PhotoGrid photos={data.food_dining_photos} field="food_dining_photos" min={2} />
          </div>

          {/* Location & Nature */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <Label className="font-medium">Location & Nature</Label>
                <p className="text-xs text-muted-foreground">Views, trails, surroundings (Min: 3)</p>
              </div>
              <input
                ref={locationInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleUpload(e.target.files, "location_nature_photos")}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => locationInputRef.current?.click()}
                disabled={uploading === "location_nature_photos"}
              >
                <Camera className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            <PhotoGrid photos={data.location_nature_photos} field="location_nature_photos" min={3} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
