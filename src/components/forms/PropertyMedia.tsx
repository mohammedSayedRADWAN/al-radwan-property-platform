import { useState, useCallback, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { Upload, X, Loader2, Play } from "lucide-react";
import { toast } from "sonner";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import type { PropertyFormValues } from "./PropertySchema";
import { useTranslation } from "react-i18next";

export const PropertyMedia = () => {
  const { t, i18n } = useTranslation();
  const { control, watch, setValue } = useFormContext<PropertyFormValues>();
  
  const existingImages = watch("existingImages") || [];
  const imageFiles = watch("imageFiles") || [];
  
  const existingVideos = watch("existingVideos") || [];
  const videoFiles = watch("videoFiles") || [];
  const newVideoLink = watch("newVideoLink") || "";

  const [dragActive, setDragActive] = useState(false);
  const [imagePreviews, setImagePreviews] = useState<{ url: string; file: File }[]>([]);
  const [videoMode, setVideoMode] = useState<"upload" | "link">("upload");

  // Keep Object URLs in sync with the current imageFiles
  useEffect(() => {
    const newPreviews = imageFiles.map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));
    setImagePreviews(newPreviews);
    return () => {
      newPreviews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [imageFiles]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleImageDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
      if (files.length === 0) {
        toast.error(i18n.language === 'ar' ? 'يرجى سحب ملفات صور فقط' : 'Please drop image files only');
        return;
      }

      setValue("imageFiles", [...imageFiles, ...files], { shouldDirty: true });
    },
    [imageFiles, setValue, i18n.language]
  );

  const handleImageFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setValue("imageFiles", [...imageFiles, ...files], { shouldDirty: true });
    e.target.value = "";
  };

  const handleVideoInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("video/"));
    if (files.length === 0) {
      toast.error(i18n.language === 'ar' ? 'يرجى اختيار ملف فيديو' : 'Please select a video file');
      return;
    }
    
    const validFiles = files.filter(f => {
        if (f.size > 50 * 1024 * 1024) {
            toast.error(i18n.language === 'ar' ? `الفيديو ${f.name} يتجاوز 50 ميجا` : `Video ${f.name} exceeds 50MB limit`);
            return false;
        }
        return true;
    });

    if (validFiles.length > 0) {
        setValue("videoFiles", [...videoFiles, ...validFiles], { shouldDirty: true });
    }
    e.target.value = "";
  };

  const removeExistingImage = (idx: number) => {
    const updated = [...existingImages];
    updated.splice(idx, 1);
    setValue("existingImages", updated, { shouldDirty: true });
  };

  const removeImageFile = (idx: number) => {
    const updated = [...imageFiles];
    updated.splice(idx, 1);
    setValue("imageFiles", updated, { shouldDirty: true });
  };

  const removeExistingVideo = (idx: number) => {
    const updated = [...existingVideos];
    updated.splice(idx, 1);
    setValue("existingVideos", updated, { shouldDirty: true });
  };

  const removeVideoFile = (idx: number) => {
    const updated = [...videoFiles];
    updated.splice(idx, 1);
    setValue("videoFiles", updated, { shouldDirty: true });
  };

  return (
    <div className="space-y-6 mb-6">
      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          {t('form.media.images')}
        </label>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleImageDrop}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
            dragActive
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          }`}
        >
          <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground mb-2">
            {i18n.language === 'ar' ? 'اسحب الصور هنا، أو انقر للتصفح' : 'Drag & drop images here, or click to browse'}
          </p>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
        
        {/* Gallery Previews */}
        {(existingImages.length > 0 || imagePreviews.length > 0) && (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-4">
            {existingImages.map((img, i) => (
              <div key={`existing-${i}`} className="relative group">
                <img src={img} alt={`Existing ${i}`} className="w-full aspect-square rounded-lg object-cover border border-border" />
                <button type="button" onClick={() => removeExistingImage(i)} className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            {imagePreviews.map((preview, i) => (
              <div key={`pending-${i}`} className="relative group ring-2 ring-primary/50 rounded-lg">
                <img src={preview.url} alt={preview.file.name} className="w-full aspect-square rounded-lg object-cover opacity-80" />
                <span className="absolute bottom-1 left-1 rtl:right-1 rtl:left-auto text-[10px] bg-primary/80 text-white px-1.5 py-0.5 rounded leading-none">
                    {i18n.language === 'ar' ? 'جاري الرفع' : 'Pending'}
                </span>
                <button type="button" onClick={() => removeImageFile(i)} className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 group-hover:opacity-100 transition-opacity z-10">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video Section */}
      <div className="bg-card p-5 rounded-xl border border-border space-y-4">
        <label className="block text-sm font-medium text-foreground mb-1 flex items-center gap-2">
          {t('form.media.videos')}
        </label>

        {existingVideos.length > 0 && (
          <div className="space-y-4 mb-4">
            {existingVideos.map((url, idx) => (
              <div key={`vid-existing-${idx}`} className="flex items-center justify-between p-3 border border-border rounded-lg bg-secondary/10">
                <span className="text-sm text-foreground truncate max-w-[80%] flex items-center gap-2">
                   <Play className="w-3 h-3 text-primary" /> {url.startsWith("http") ? url : `Storage: ${url}`}
                </span>
                <button type="button" onClick={() => removeExistingVideo(idx)} className="text-destructive hover:bg-destructive/10 p-1.5 rounded-full"><X className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        )}

        {videoFiles.length > 0 && (
          <div className="space-y-4 mb-4">
            {videoFiles.map((file, idx) => (
              <div key={`vid-pending-${idx}`} className="flex items-center justify-between p-3 border-2 border-primary/20 rounded-lg bg-primary/5">
                <span className="text-sm text-foreground font-medium truncate max-w-[80%] flex items-center gap-2">
                   <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] rounded-full">{i18n.language === 'ar' ? 'جاري' : 'Pending'}</span>
                   {file.name}
                </span>
                <button type="button" onClick={() => removeVideoFile(idx)} className="text-destructive p-1.5"><X className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        )}

        <div className="border border-border rounded-lg p-4 bg-secondary/5">
          <div className="flex gap-4 mb-4 border-b border-border pb-2">
            <button type="button" className={`text-sm font-medium pb-2 -mb-[9px] border-b-2 transition-colors ${videoMode === "upload" ? "border-primary text-primary" : "text-muted-foreground"}`} onClick={() => setVideoMode("upload")}>
               {i18n.language === 'ar' ? 'رفع ملف (بحد أقصى 50 ميجا)' : 'Upload File (Max 50MB)'}
            </button>
            <button type="button" className={`text-sm font-medium pb-2 -mb-[9px] border-b-2 transition-colors ${videoMode === "link" ? "border-primary text-primary" : "text-muted-foreground"}`} onClick={() => setVideoMode("link")}>
               {i18n.language === 'ar' ? 'إضافة رابط خارجي' : 'Paste External Link'}
            </button>
          </div>

          {videoMode === "upload" ? (
             <div className="relative group p-6 text-center border-2 border-dashed border-border rounded-lg bg-background">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">{i18n.language === 'ar' ? 'انقر أو اسحب الفيديو هنا (MP4, MOV)' : 'Click or Drag Video (MP4, MOV)'}</p>
                <input type="file" accept="video/*" multiple onChange={handleVideoInput} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
             </div>
          ) : (
             <div className="flex gap-2 items-center">
               <FormField
                  control={control}
                  name="newVideoLink"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <input {...field} value={field.value || ""} type="url" placeholder={t('form.media.vidLink')} className="form-input-custom w-full" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
               />
               <button type="button" onClick={() => { const link = watch("newVideoLink"); if (link?.trim()) { setValue("existingVideos", [...existingVideos, link.trim()]); setValue("newVideoLink", ""); } }} className="btn-primary-custom whitespace-nowrap px-4 py-2 text-sm">
                 {t('form.media.addLink')}
               </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
