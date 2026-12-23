import * as z from "zod";

export const propertySchema = z.object({
  title_ar: z.string().max(200, "Title is too long").optional(),
  title_en: z.string().max(200, "Title is too long").optional(),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  location_ar: z.string().max(200, "Location is too long").optional(),
  location_en: z.string().max(200, "Location is too long").optional(),
  description_ar: z.string().max(2000, "Description is too long").optional(),
  description_en: z.string().max(2000, "Description is too long").optional(),
  
  property_type: z.string().optional().nullable(),
  property_type_ar: z.string().optional().nullable(),
  property_type_en: z.string().optional().nullable(),
  sale_type: z.string().default("primary"),
  status: z.string().default("available"),
  
  area_sqm: z.union([z.coerce.number().min(0), z.literal("")]).transform(v => v === "" ? null : v).optional().nullable(),
  bedrooms: z.union([z.coerce.number().min(0), z.literal("")]).transform(v => v === "" ? null : v).optional().nullable(),
  bathrooms: z.union([z.coerce.number().min(0), z.literal("")]).transform(v => v === "" ? null : v).optional().nullable(),
  
  amenities: z.array(z.string()).default([]),
  
  ref_number: z.string().max(50, "Ref number is too long").optional().nullable(),
  developer_name_ar: z.string().max(200, "Developer name is too long").optional().nullable(),
  developer_name_en: z.string().max(200, "Developer name is too long").optional().nullable(),
  
  owner_name: z.string().max(200, "Owner name is too long").optional().nullable(),
  owner_phone: z.string().max(50, "Phone is too long").optional().nullable(),
  
  payment_method: z.enum(["cash", "installments", "both"]).default("cash"),
  down_payment: z.union([z.coerce.number().min(0), z.literal("")]).transform(v => v === "" ? null : v).optional().nullable(),
  installments_years: z.union([z.coerce.number().min(0).max(30), z.literal("")]).transform(v => v === "" ? null : v).optional().nullable(),

  // Local state for tracking URLs vs new Files
  imageFiles: z.array(z.instanceof(File)).default([]),
  existingImages: z.array(z.string()).default([]),

  videoFiles: z.array(z.instanceof(File)).default([]),
  existingVideos: z.array(z.string()).default([]),
  
  // Custom video links (e.g. youtube placeholders)
  newVideoLink: z.string().optional(),
}).superRefine((data, ctx) => {
  // Require at least one language for title and location
  if (!data.title_ar?.trim() && !data.title_en?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["title_en"],
      message: "Please provide either an English or Arabic title.",
    });
  }
  
  if (!data.location_ar?.trim() && !data.location_en?.trim()) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["location_en"],
      message: "Please provide either an English or Arabic location.",
    });
  }

  // If payment method is not cash, down payment and years are theoretically required. 
  // For safety, we will require them.
  if (data.payment_method !== "cash") {
    if (data.down_payment === null || data.down_payment === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["down_payment"],
        message: "Down payment is required for installments",
      });
    }
    if (data.installments_years === null || data.installments_years === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["installments_years"],
        message: "Years duration is required for installments",
      });
    }
  }
});

export type PropertyFormValues = z.infer<typeof propertySchema>;
