import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Plus, X } from "lucide-react";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import type { PropertyFormValues } from "./PropertySchema";
import { useTranslation } from "react-i18next";

const COMMON_AMENITIES = [
  "Swimming Pool",
  "Gym",
  "Garden",
  "Parking",
  "Security",
  "Elevator",
  "Balcony",
  "Central AC",
  "Smart Home",
  "Maid Room",
  "Storage",
  "BBQ Area",
];

const AMENITY_TRANSLATIONS: Record<string, { en: string; ar: string }> = {
  "Swimming Pool": { en: "Swimming Pool", ar: "حمام سباحة" },
  "Gym": { en: "Gym", ar: "جيم" },
  "Garden": { en: "Garden", ar: "حديقة" },
  "Parking": { en: "Parking", ar: "موقف سيارات" },
  "Security": { en: "Security", ar: "أمن وحراسة" },
  "Elevator": { en: "Elevator", ar: "مصعد" },
  "Balcony": { en: "Balcony", ar: "شرفة / بلكونة" },
  "Central AC": { en: "Central AC", ar: "تكييف مركزي" },
  "Smart Home": { en: "Smart Home", ar: "منزل ذكي" },
  "Maid Room": { en: "Maid Room", ar: "غرفة خادمة" },
  "Storage": { en: "Storage", ar: "مخزن" },
  "BBQ Area": { en: "BBQ Area", ar: "منطقة شواء" },
};

export const PropertyAmenities = () => {
  const { t, i18n } = useTranslation();
  const { control, setValue, watch } = useFormContext<PropertyFormValues>();
  const [customAmenity, setCustomAmenity] = useState("");
  const amenities = watch("amenities") || [];

  const toggleAmenity = (amenity: string) => {
    const newAmenities = amenities.includes(amenity)
      ? amenities.filter((a) => a !== amenity)
      : [...amenities, amenity];
    setValue("amenities", newAmenities, { shouldDirty: true });
  };

  const addCustomAmenity = () => {
    const trimmed = customAmenity.trim();
    if (trimmed && !amenities.includes(trimmed)) {
      setValue("amenities", [...amenities, trimmed], { shouldDirty: true });
      setCustomAmenity("");
    }
  };

  return (
    <div className="mb-6">
      <FormField
        control={control}
        name="amenities"
        render={() => (
          <FormItem>
            <FormLabel>{t('propertyDetails.amenities')}</FormLabel>
            <FormControl>
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-3">
                  {COMMON_AMENITIES.map((amenity) => (
                    <label
                      key={amenity}
                      className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-all ${
                        amenities.includes(amenity)
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={amenities.includes(amenity)}
                        onChange={() => toggleAmenity(amenity)}
                        className="sr-only"
                      />
                      <span className="text-sm">
                        {i18n.language === 'ar' ? AMENITY_TRANSLATIONS[amenity]?.ar : AMENITY_TRANSLATIONS[amenity]?.en}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-2 mb-2">
                  <input
                    value={customAmenity}
                    onChange={(e) => setCustomAmenity(e.target.value)}
                    className="form-input-custom flex-1"
                    placeholder={t('placeholders.addCustomAmenity')}
                    maxLength={100}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCustomAmenity();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addCustomAmenity}
                    className="btn-outline-custom flex items-center gap-1 text-sm whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" /> {i18n.language === 'ar' ? 'إضافة' : 'Add'}
                  </button>
                </div>
                {amenities.filter((a) => !COMMON_AMENITIES.includes(a)).length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {amenities
                      .filter((a) => !COMMON_AMENITIES.includes(a))
                      .map((a, i) => (
                        <span
                          key={i}
                          className="flex items-center gap-1 bg-secondary text-secondary-foreground text-sm px-3 py-1 rounded-full"
                        >
                          {a}
                          <button
                            type="button"
                            onClick={() => toggleAmenity(a)}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                  </div>
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
