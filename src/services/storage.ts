import { supabase } from "@/integrations/supabase/client";

/**
 * Uploads an image file to the 'property-images' bucket and returns its public URL.
 */
export const uploadImage = async (file: File): Promise<string> => {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `properties/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from("property-images")
    .upload(filePath, file);

  if (uploadError) throw new Error(uploadError.message);

  const { data: urlData } = supabase.storage
    .from("property-images")
    .getPublicUrl(filePath);

  return urlData.publicUrl;
};

/**
 * Uploads a video file to the 'property-videos' bucket and returns its storage path.
 */
export const uploadVideo = async (file: File): Promise<string> => {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `properties/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from("property-videos")
    .upload(filePath, file);

  if (uploadError) throw new Error(uploadError.message);

  return filePath;
};
