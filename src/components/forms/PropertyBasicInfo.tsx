import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PropertyFormValues } from "./PropertySchema";
import { useTranslation } from "react-i18next";

export const PropertyBasicInfo = () => {
  const { t } = useTranslation();
  const { control, watch } = useFormContext<PropertyFormValues>();
  const saleType = watch("sale_type");

  return (
    <>
      {/* Internal Admin Fields */}
      <div className="bg-secondary/30 p-5 rounded-xl border border-primary/20 space-y-4 mb-6">
        <h3 className="text-sm font-semibold text-primary flex items-center gap-2">
          {t('form.internal.title')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={control}
            name="ref_number"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('form.internal.ref')}</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom bg-background w-full"
                    maxLength={50}
                    placeholder={t('placeholders.ref')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="sale_type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('search.saleType.label')}</FormLabel>
                <FormControl>
                  <select {...field} className="form-input-custom bg-background w-full">
                    <option value="primary">{t('search.saleType.primary')}</option>
                    <option value="resale">{t('search.saleType.resale')}</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* developer_name has been moved to language tabs */}
      </div>

      {/* Common Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <FormField
          control={control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.basic.price')}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  type="number"
                  min="0"
                  className="form-input-custom w-full"
                  placeholder={t('placeholders.price')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.basic.status')}</FormLabel>
              <FormControl>
                <select {...field} className="form-input-custom w-full">
                  <option value="available">{t('search.status.available')}</option>
                  <option value="reserved">{t('search.status.reserved')}</option>
                  <option value="sold">{t('search.status.sold')}</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* Localized Content */}
      <Tabs defaultValue="en" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="en">English (EN)</TabsTrigger>
          <TabsTrigger value="ar">Arabic (AR)</TabsTrigger>
        </TabsList>
        
        <TabsContent value="en" className="space-y-4">
          <FormField
            control={control}
            name="title_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title (English)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    className="form-input-custom w-full"
                    maxLength={200}
                    placeholder={t('placeholders.title')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="location_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location (English)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    className="form-input-custom w-full"
                    maxLength={200}
                    placeholder={t('placeholders.location')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="description_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description (English)</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full"
                    rows={4}
                    maxLength={2000}
                    placeholder={t('placeholders.description')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="property_type_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Property Type (English)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full"
                    placeholder={t('placeholders.property_type')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {saleType === "primary" && (
            <FormField
              control={control}
              name="developer_name_en"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Developer Name (English)</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      value={field.value || ""}
                      className="form-input-custom w-full"
                      maxLength={200}
                      placeholder={t('placeholders.developer_name')}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </TabsContent>

        <TabsContent value="ar" className="space-y-4" dir="rtl">
          <FormField
            control={control}
            name="title_ar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>العنوان (Title)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    className="form-input-custom w-full text-right"
                    maxLength={200}
                    placeholder={t('placeholders.title')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="location_ar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الموقع (Location)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    className="form-input-custom w-full text-right"
                    maxLength={200}
                    placeholder={t('placeholders.location')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name="description_ar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الوصف (Description)</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full text-right"
                    rows={4}
                    maxLength={2000}
                    placeholder={t('placeholders.description')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="property_type_ar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>نوع العقار (Property Type)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full text-right"
                    placeholder={t('placeholders.property_type')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {saleType === "primary" && (
            <FormField
              control={control}
              name="developer_name_ar"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المطور (Developer Name)</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      value={field.value || ""}
                      className="form-input-custom w-full text-right"
                      maxLength={200}
                      placeholder={t('placeholders.developer_name')}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </TabsContent>
      </Tabs>
    </>
  );
};
