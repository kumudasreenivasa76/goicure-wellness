import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Home, Utensils } from "lucide-react";

interface AccommodationStepProps {
  data: any;
  updateData: (data: any) => void;
}

export function AccommodationStep({ data, updateData }: AccommodationStepProps) {
  const [formData, setFormData] = useState({
    room_types: data.room_types || [],
    room_photos: data.room_photos || [],
    meal_types: data.meal_types || [],
    facility_list: data.facility_list || []
  });

  const handleChange = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    updateData(newData);
  };

  const handleRoomTypeToggle = (roomType: string) => {
    const current = formData.room_types || [];
    const updated = current.includes(roomType)
      ? current.filter((r: string) => r !== roomType)
      : [...current, roomType];
    handleChange('room_types', updated);
  };

  const handleMealTypeToggle = (mealType: string) => {
    const current = formData.meal_types || [];
    const updated = current.includes(mealType)
      ? current.filter((m: string) => m !== mealType)
      : [...current, mealType];
    handleChange('meal_types', updated);
  };

  const handleFacilityToggle = (facility: string) => {
    const current = formData.facility_list || [];
    const updated = current.includes(facility)
      ? current.filter((f: string) => f !== facility)
      : [...current, facility];
    handleChange('facility_list', updated);
  };

  const roomTypes = [
    'Private Room (Single)',
    'Double Room (Couples)',
    'Twin Shared Room',
    'Shared Room / Dorm',
    'Deluxe Room',
    'Deluxe Couple Room',
    'Couples Suite',
    'Villa / Cottage',
    'Glamping Tent'
  ];
  const mealTypes = ['Vegetarian', 'Vegan', 'Satvik', 'Non-Vegetarian', 'Gluten-Free', 'Raw Food'];
  const facilities = [
    'Swimming Pool', 'Gym', 'Spa', 'Meditation Hall', 'Library', 'Nature Trails',
    'Organic Garden', 'Steam Room', 'Sauna', 'Massage Rooms', 'Yoga Studio', 'Restaurant'
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-wellness-sage-dark mb-2">Accommodation & Facilities</h2>
        <p className="text-muted-foreground">
          Details about rooms, dining options, and facilities available to guests.
        </p>
      </div>

      {/* Room Types */}
      <Card className="p-6">
        <Label className="text-lg font-medium text-wellness-sage-dark mb-4 block flex items-center gap-2">
          <Home className="w-5 h-5" />
          Room Types Available *
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {roomTypes.map((roomType) => (
            <div key={roomType} className="flex items-center space-x-2">
              <Checkbox
                id={roomType}
                checked={formData.room_types.includes(roomType)}
                onCheckedChange={() => handleRoomTypeToggle(roomType)}
              />
              <Label
                htmlFor={roomType}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {roomType}
              </Label>
            </div>
          ))}
        </div>
      </Card>

      {/* Room Photos Upload */}
      <Card className="p-6 border-dashed border-2 border-wellness-sage-light hover:border-wellness-sage transition-colors">
        <div className="text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-wellness-sage-light rounded-full flex items-center justify-center">
            <Upload className="w-6 h-6 text-wellness-sage" />
          </div>
          <div>
            <Label className="text-lg font-medium text-wellness-sage-dark">Room Photos</Label>
            <p className="text-sm text-muted-foreground mt-1">
              Upload high-quality photos of your accommodation (Multiple files accepted)
            </p>
          </div>
          <Input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              const fileNames = files.map(file => file.name);
              handleChange('room_photos', fileNames);
            }}
            className="max-w-md mx-auto"
          />
          {formData.room_photos.length > 0 && (
            <div className="text-sm text-wellness-sage">
              {formData.room_photos.length} photos uploaded
            </div>
          )}
        </div>
      </Card>

      {/* Meal Types */}
      <Card className="p-6">
        <Label className="text-lg font-medium text-wellness-sage-dark mb-4 block flex items-center gap-2">
          <Utensils className="w-5 h-5" />
          Meal Types & Dietary Options *
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {mealTypes.map((mealType) => (
            <div key={mealType} className="flex items-center space-x-2">
              <Checkbox
                id={mealType}
                checked={formData.meal_types.includes(mealType)}
                onCheckedChange={() => handleMealTypeToggle(mealType)}
              />
              <Label
                htmlFor={mealType}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {mealType}
              </Label>
            </div>
          ))}
        </div>
      </Card>

      {/* Facilities */}
      <Card className="p-6">
        <Label className="text-lg font-medium text-wellness-sage-dark mb-4 block">
          Facilities & Amenities
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {facilities.map((facility) => (
            <div key={facility} className="flex items-center space-x-2">
              <Checkbox
                id={facility}
                checked={formData.facility_list.includes(facility)}
                onCheckedChange={() => handleFacilityToggle(facility)}
              />
              <Label
                htmlFor={facility}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {facility}
              </Label>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4 bg-wellness-sage-light bg-opacity-10 border-wellness-sage-light">
        <p className="text-sm text-wellness-sage-dark">
          <strong>Photography Tips:</strong> High-quality, well-lit photos of rooms and facilities 
          significantly increase booking rates. Consider professional photography for best results.
        </p>
      </Card>
    </div>
  );
}