import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Eye, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";

import PropertyCard from "./PropertyCard";
import { Form } from "@/components/ui/form";
import { propertySchema, type PropertyFormValues } from "./forms/PropertySchema";
import { SectionABasic, SectionBFinancial, SectionCPhysical, SectionDMarketing } from "./forms/PropertySections";
import { PropertyAmenities } from "./forms/PropertyAmenities";
import { PropertyMedia } from "./forms/PropertyMedia";
import { uploadImage, uploadVideo } from "@/services/storage";
import { useTranslation } from "react-i18next";

type Property = Tables<"properties">;

interface PropertyFormProps {
  initial?: Property | null;
  onSubmit: (data: {
    title: string;
    title_ar?: string;
    title_en?: string;
    price: number;
    location: string;
    location_ar?: string;
    location_en?: string;
    full_description: string;
    description_ar?: string;
    description_en?: string;
    property_type: string | null;
    property_type_ar?: string | null;
    property_type_en?: string | null;
    sale_type: string;
    status: string;
    area_sqm: number | null;
    bedrooms: number | null;
    bathrooms: number | null;
    amenities: string[];
    images: string[];
    ref_number: string | null;
    developer_name: string | null;
    developer_name_ar?: string | null;
    developer_name_en?: string | null;
    owner_name?: string | null;
    owner_phone?: string | null;
    video_urls: string[];
    payment_method: string | null;
    down_payment: number | null;
    installments_years: number | null;
  }) => void;
  onCancel?: () => void;
  loading?: boolean;
}

const PropertyForm = ({ initial, onSubmit, onCancel, loading }: PropertyFormProps) => {
  const { t, i18n } = useTranslation();
  const [showPreview, setShowPreview] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Initialize form
  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title_ar: "",
      title_en: "",
      price: 0,
      location_ar: "",
      location_en: "",
      description_ar: "",
      description_en: "",
      property_type_ar: "",
      property_type_en: "",
      sale_type: "primary",
      status: "available",
      area_sqm: null,
      bedrooms: null,
      bathrooms: null,
      amenities: [],
      ref_number: "",
      developer_name_ar: "",
      developer_name_en: "",
      payment_method: "cash",
      down_payment: null,
      installments_years: null,
      imageFiles: [],
      existingImages: [],
      videoFiles: [],
      existingVideos: [],
      newVideoLink: "",
    },
  });

  // Populate form with initial data when editing
  useEffect(() => {
    if (initial) {
      form.reset({
        title_ar: (initial as any).title_ar || "",
        title_en: (initial as any).title_en || initial.title || "",
        price: initial.price || 0,
        location_ar: (initial as any).location_ar || "",
        location_en: (initial as any).location_en || initial.location || "",
        description_ar: (initial as any).description_ar || "",
        description_en: (initial as any).description_en || initial.full_description || "",
        property_type: initial.property_type || "",
        property_type_ar: (initial as any).property_type_ar || "",
        property_type_en: (initial as any).property_type_en || "",
        sale_type: initial.sale_type || "primary",
        status: initial.status || "available",
        area_sqm: initial.area_sqm || null,
        bedrooms: initial.bedrooms || null,
        bathrooms: initial.bathrooms || null,
        amenities: initial.amenities || [],
        ref_number: initial.ref_number || "",
        developer_name_ar: (initial as any).developer_name_ar || "",
        developer_name_en: (initial as any).developer_name_en || initial.developer_name || "",
        owner_name: (initial as any).owner_name || "",
        owner_phone: (initial as any).owner_phone || "",
        payment_method: (initial.payment_method as "cash" | "installments" | "both") || "cash",
        down_payment: initial.down_payment || null,
        installments_years: initial.installments_years || null,
        imageFiles: [],
        existingImages: initial.images || [],
        videoFiles: [],
        existingVideos: initial.video_urls || [],
        newVideoLink: "",
      });
    } else {
      form.reset({
        title_ar: "",
        title_en: "",
        price: 0,
        location_ar: "",
        location_en: "",
        description_ar: "",
        description_en: "",
        property_type: "",
        property_type_ar: "",
        property_type_en: "",
        sale_type: "primary",
        status: "available",
        area_sqm: null,
        bedrooms: null,
        bathrooms: null,
        amenities: [],
        ref_number: "",
        developer_name_ar: "",
        developer_name_en: "",
        owner_name: "",
        owner_phone: "",
        payment_method: "cash",
        down_payment: null,
        installments_years: null,
        imageFiles: [],
        existingImages: [],
        videoFiles: [],
        existingVideos: [],
        newVideoLink: "",
      });
    }
  }, [initial, form]);

  const handleFormSubmit = async (data: PropertyFormValues) => {
    setIsUploading(true);
    try {
      // 1. Upload Images
      let uploadedImageUrls: string[] = [];
      if (data.imageFiles.length > 0) {
        toast.info(t('form.messages.uploadingImg', { count: data.imageFiles.length }));
        uploadedImageUrls = await Promise.all(
          data.imageFiles.map((file) => uploadImage(file))
        );
      }
      const finalImages = [...data.existingImages, ...uploadedImageUrls];

      // 2. Upload Videos
      let uploadedVideoUrls: string[] = [];
      if (data.videoFiles.length > 0) {
        toast.info(t('form.messages.uploadingVid', { count: data.videoFiles.length }));
        uploadedVideoUrls = await Promise.all(
          data.videoFiles.map((file) => uploadVideo(file))
        );
      }
      const finalVideos = [...data.existingVideos, ...uploadedVideoUrls];
      if (data.newVideoLink?.trim()) finalVideos.push(data.newVideoLink.trim());

      // 3. Final Submit
      onSubmit({
        title: data.title_en || data.title_ar,
        title_ar: data.title_ar,
        title_en: data.title_en,
        price: data.price,
        location: data.location_en || data.location_ar,
        location_ar: data.location_ar,
        location_en: data.location_en,
        full_description: data.description_en || data.description_ar || "",
        description_ar: data.description_ar || "",
        description_en: data.description_en || "",
        property_type: data.property_type || null,
        property_type_ar: data.property_type === 'apartment' ? 'شقة' : data.property_type === 'villa' ? 'فيلا' : data.property_type === 'commercial' ? 'تجاري' : data.property_type === 'office' ? 'مكتب' : null,
        property_type_en: data.property_type === 'apartment' ? 'Apartment' : data.property_type === 'villa' ? 'Villa' : data.property_type === 'commercial' ? 'Commercial' : data.property_type === 'office' ? 'Office' : null,
        sale_type: data.sale_type,
        status: data.status,
        area_sqm: data.area_sqm || null,
        bedrooms: data.bedrooms || null,
        bathrooms: data.bathrooms || null,
        amenities: data.amenities,
        images: finalImages,
        ref_number: data.ref_number || null,
        developer_name: data.developer_name_en || data.developer_name_ar || null,
        developer_name_ar: data.developer_name_ar || null,
        developer_name_en: data.developer_name_en || null,
        video_urls: finalVideos,
        payment_method: data.payment_method,
        down_payment: data.down_payment || null,
        installments_years: data.installments_years || null,
        owner_name: data.owner_name || null,
        owner_phone: data.owner_phone || null,
      });

    } catch (error: any) {
      toast.error(t('form.messages.uploadError'));
    } finally {
      setIsUploading(false);
    }
  };

  const previewValues = form.watch();
  const previewProperty = {
    id: "preview",
    title: previewValues.title_en || previewValues.title_ar || "Property Title",
    price: previewValues.price || 0,
    location: previewValues.location_en || previewValues.location_ar || "Location",
    full_description: previewValues.description_en || previewValues.description_ar,
    property_type: previewValues.property_type_en || previewValues.property_type_ar || "Apartment",
    developer_name: previewValues.developer_name_en || previewValues.developer_name_ar || "",
    amenities: previewValues.amenities,
    images: previewValues.existingImages?.length > 0 ? previewValues.existingImages : ["/placeholder.svg"],
    status: previewValues.status,
    video_url: previewValues.existingVideos?.[0] || null,
    video_urls: previewValues.existingVideos,
    payment_method: previewValues.payment_method,
    down_payment: previewValues.down_payment,
    installments_years: previewValues.installments_years,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const isFormLoading = loading || isUploading;

  const handleFormError = (errors: any) => {
    // Extract actual error messages from the react-hook-form errors object
    const errorMessages = Object.values(errors)
      .map((err: any) => err.message)
      .filter(Boolean)
      .join(", ");
      
    toast.error(errorMessages || "Please fill all required fields. Check both English and Arabic tabs.");
    console.error("Form validation errors:", errors);
  };

  return (
    <div className="space-y-6 relative">
      {onCancel && (
        <button 
          onClick={onCancel}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-2 font-medium"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          {t('common.backToDashboard', 'Back to Dashboard')}
        </button>
      )}
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit, handleFormError)} className="space-y-5 pb-24">
          <SectionABasic />
          <SectionBFinancial />
          <SectionCPhysical />
          <SectionDMarketing />
          <PropertyAmenities />
          <PropertyMedia />

          <div className="fixed bottom-0 start-0 end-0 md:start-[250px] p-4 bg-background/80 backdrop-blur-lg border-t z-50 flex flex-wrap gap-3 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
            <button type="submit" disabled={isFormLoading} className="btn-primary-custom flex items-center gap-2">
              {isFormLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {isFormLoading ? t('form.actions.saving') : initial ? t('form.actions.update') : t('form.actions.add')}
            </button>
            <button type="button" onClick={() => setShowPreview(!showPreview)} className="btn-outline-custom flex items-center gap-2">
              <Eye className="w-4 h-4" />
              {showPreview ? t('form.actions.hide') : t('form.actions.preview')}
            </button>
            {onCancel && (
              <button type="button" onClick={onCancel} className="btn-outline-custom">
                {t('form.actions.cancel')}
              </button>
            )}
          </div>
        </form>
      </Form>

      {showPreview && (
        <div className="border-t pt-6 pb-24">
          <h3 className="text-lg font-semibold mb-4 text-foreground">{t('form.actions.preview')}</h3>
          <div className="max-w-sm">
            <PropertyCard property={previewProperty as any} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyForm;
