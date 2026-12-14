import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Upload, Plus, X, User } from "lucide-react";

interface PractitionersStepProps {
  data: any;
  updateData: (data: any) => void;
}

interface Practitioner {
  instructor_name: string;
  instructor_bio: string;
  instructor_specialization: string;
  certifications: string;
  profile_photo: string;
}

export function PractitionersStep({ data, updateData }: PractitionersStepProps) {
  const [practitioners, setPractitioners] = useState<Practitioner[]>(
    data.practitioners || []
  );

  const updateData_ = (newPractitioners: Practitioner[]) => {
    setPractitioners(newPractitioners);
    updateData({ practitioners: newPractitioners });
  };

  const addPractitioner = () => {
    updateData_([...practitioners, {
      instructor_name: '',
      instructor_bio: '',
      instructor_specialization: '',
      certifications: '',
      profile_photo: ''
    }]);
  };

  const removePractitioner = (index: number) => {
    updateData_(practitioners.filter((_, i) => i !== index));
  };

  const updatePractitioner = (index: number, field: keyof Practitioner, value: string) => {
    const updated = practitioners.map((practitioner, i) => 
      i === index ? { ...practitioner, [field]: value } : practitioner
    );
    updateData_(updated);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-goicure-blue-dark mb-2">Practitioners & Experts (Optional)</h2>
        <p className="text-muted-foreground">
          Add information about instructors and wellness experts at your retreat. This step is optional - you can skip it if you don't have specific practitioners to feature or if you offer facilities-based services like spa treatments, thermal springs, or self-guided experiences.
        </p>
      </div>

      {/* Skip Option */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-goicure-blue-dark">No practitioners to add?</h3>
            <p className="text-sm text-muted-foreground">
              Many wellness centers focus on facilities, spa services, or self-guided experiences without specific instructors.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => updateData_([])}
            className={`${practitioners.length === 0 ? 'bg-goicure-blue text-white' : 'border-goicure-blue text-goicure-blue hover:bg-goicure-blue hover:text-white'}`}
          >
            {practitioners.length === 0 ? 'Skipped' : 'Skip This Step'}
          </Button>
        </div>
      </Card>

      {practitioners.length > 0 && practitioners.map((practitioner, index) => (
        <Card key={index} className="p-6 bg-gradient-card shadow-card-wellness">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-goicure-blue-dark flex items-center gap-2">
              <User className="w-5 h-5" />
              Practitioner {index + 1}
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => removePractitioner(index)}
              className="text-destructive hover:text-destructive"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor={`name_${index}`}>Instructor Name *</Label>
              <Input
                id={`name_${index}`}
                value={practitioner.instructor_name}
                onChange={(e) => updatePractitioner(index, 'instructor_name', e.target.value)}
                placeholder="e.g., Sarah Johnson"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`specialization_${index}`}>Specialization *</Label>
              <Input
                id={`specialization_${index}`}
                value={practitioner.instructor_specialization}
                onChange={(e) => updatePractitioner(index, 'instructor_specialization', e.target.value)}
                placeholder="e.g., Hatha Yoga, Meditation, Ayurveda"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor={`bio_${index}`}>Instructor Bio *</Label>
              <Textarea
                id={`bio_${index}`}
                value={practitioner.instructor_bio}
                onChange={(e) => updatePractitioner(index, 'instructor_bio', e.target.value)}
                placeholder="Brief biography highlighting experience, background, teaching philosophy..."
                rows={4}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor={`certifications_${index}`}>Certifications</Label>
              <Textarea
                id={`certifications_${index}`}
                value={practitioner.certifications}
                onChange={(e) => updatePractitioner(index, 'certifications', e.target.value)}
                placeholder="e.g., RYT-500 Yoga Alliance, Certified Ayurvedic Practitioner, Meditation Teacher Training..."
                rows={3}
              />
            </div>

            {/* Profile Photo Upload */}
            <div className="md:col-span-2">
              <Label className="text-sm font-medium mb-2 block">Profile Photo</Label>
              <Card className="p-4 border-dashed border-2 border-goicure-blue-light hover:border-goicure-blue transition-colors">
                <div className="text-center space-y-3">
                  <div className="mx-auto w-10 h-10 bg-goicure-blue-light rounded-full flex items-center justify-center">
                    <Upload className="w-5 h-5 text-goicure-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Upload instructor photo (Professional headshot recommended)
                    </p>
                  </div>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        updatePractitioner(index, 'profile_photo', file.name);
                      }
                    }}
                    className="max-w-sm mx-auto"
                  />
                  {practitioner.profile_photo && (
                    <div className="text-sm text-goicure-blue">
                      📷 {practitioner.profile_photo}
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </Card>
      ))}

      {practitioners.length > 0 && (
        <div className="text-center">
          <Button
            onClick={addPractitioner}
            variant="outline"
            className="border-goicure-blue text-goicure-blue hover:bg-goicure-blue hover:text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Another Practitioner
          </Button>
        </div>
      )}

      {practitioners.length === 0 && (
        <div className="text-center py-8">
          <Button
            onClick={addPractitioner}
            className="bg-goicure-blue hover:bg-goicure-blue-dark"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Practitioner
          </Button>
        </div>
      )}

      <Card className="p-4 bg-goicure-blue-light bg-opacity-10 border-goicure-blue-light">
        <p className="text-sm text-goicure-blue-dark">
          <strong>Note:</strong> This step is completely optional. Many successful wellness centers focus on spa services, thermal springs, nature experiences, or self-guided activities without featuring specific practitioners. You can always add practitioner information later.
        </p>
      </Card>
    </div>
  );
}