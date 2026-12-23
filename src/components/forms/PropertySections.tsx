import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PropertyFormValues } from "./PropertySchema";
import { useTranslation } from "react-i18next";

export const SectionABasic = () => {
  const { t, i18n } = useTranslation();
  const { control } = useFormContext<PropertyFormValues>();

  const propertyTypes = [
    { value: "apartment", labelEn: "Apartment", labelAr: "شقة" },
    { value: "villa", labelEn: "Villa", labelAr: "فيلا" },
    { value: "commercial", labelEn: "Commercial", labelAr: "تجاري" },
    { value: "office", labelEn: "Office", labelAr: "مكتب" },
  ];

  return (
    <div className="bg-card p-6 rounded-2xl border border-border space-y-6 shadow-sm">
      <h2 className="text-xl font-bold text-foreground mb-4 border-b border-border pb-2">
        {t('form.sections.basic')}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="title_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title (English) *</FormLabel>
              <FormControl>
                <input
                  {...field}
                  className="form-input-custom w-full text-start"
                  placeholder="Enter property title in English..."
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="title_ar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>العنوان (Arabic) *</FormLabel>
              <FormControl>
                <input
                  {...field}
                  className="form-input-custom w-full text-end"
                  placeholder="أدخل عنوان العقار بالعربية..."
                  dir="rtl"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <FormField
          control={control}
          name="ref_number"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.internal.ref', 'Ref Number')}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  value={field.value || ""}
                  className="form-input-custom w-full"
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
          name="property_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.basic.type', 'Property Type')}</FormLabel>
              <FormControl>
                <select {...field} value={field.value || ""} className="form-input-custom bg-background w-full">
                  <option value="" disabled>Select Type...</option>
                  {propertyTypes.map(pt => (
                    <option key={pt.value} value={pt.value}>
                      {i18n.language === 'ar' ? pt.labelAr : pt.labelEn}
                    </option>
                  ))}
                </select>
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
              <FormLabel>{t('search.saleType.label', 'Sale Type')}</FormLabel>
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

        <FormField
          control={control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.basic.status', 'Status')}</FormLabel>
              <FormControl>
                <select {...field} className="form-input-custom bg-background w-full">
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
    </div>
  );
};

export const SectionBFinancial = () => {
  const { t } = useTranslation();
  const { control, watch } = useFormContext<PropertyFormValues>();
  const paymentMethod = watch("payment_method");

  return (
    <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20 space-y-6 shadow-sm">
      <h2 className="text-xl font-bold text-primary mb-4 border-b border-primary/20 pb-2 flex items-center gap-2">
        {t('form.sections.financial')}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FormField
          control={control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-primary">{t('form.basic.price', 'Total Price')} *</FormLabel>
              <FormControl>
                <input
                  {...field}
                  type="number"
                  min="0"
                  className="form-input-custom w-full font-bold text-lg"
                  placeholder={t('placeholders.price')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="payment_method"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.details.payment', 'Payment Method')}</FormLabel>
              <FormControl>
                <select {...field} className="form-input-custom bg-background w-full">
                  <option value="cash">{t('form.details.cash')}</option>
                  <option value="installments">{t('form.details.installments')}</option>
                  <option value="both">{t('form.details.both')}</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="down_payment"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={paymentMethod === 'cash' ? 'text-muted-foreground' : ''}>
                {t('form.details.downPayment', 'Down Payment')}
              </FormLabel>
              <FormControl>
                <input
                  {...field}
                  value={field.value ?? ""}
                  type="number"
                  min="0"
                  disabled={paymentMethod === 'cash'}
                  className="form-input-custom w-full disabled:opacity-50"
                  placeholder={t('placeholders.downPayment')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="installments_years"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={paymentMethod === 'cash' ? 'text-muted-foreground' : ''}>
                {t('form.details.years', 'Installment Years')}
              </FormLabel>
              <FormControl>
                <input
                  {...field}
                  value={field.value ?? ""}
                  type="number"
                  min="1"
                  max="30"
                  disabled={paymentMethod === 'cash'}
                  className="form-input-custom w-full disabled:opacity-50"
                  placeholder={t('placeholders.installments_years')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};

export const SectionCPhysical = () => {
  const { t } = useTranslation();
  const { control } = useFormContext<PropertyFormValues>();

  return (
    <div className="bg-card p-6 rounded-2xl border border-border space-y-6 shadow-sm">
      <h2 className="text-xl font-bold text-foreground mb-4 border-b border-border pb-2">
        {t('form.sections.physical')}
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <FormField
          control={control}
          name="area_sqm"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.details.area', 'Area (sqm)')}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  value={field.value ?? ""}
                  type="number"
                  min="0"
                  className="form-input-custom w-full"
                  placeholder={t('placeholders.area')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="bedrooms"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.details.beds', 'Bedrooms')}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  value={field.value ?? ""}
                  type="number"
                  min="0"
                  className="form-input-custom w-full"
                  placeholder={t('placeholders.bedrooms')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="bathrooms"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.details.baths', 'Bathrooms')}</FormLabel>
              <FormControl>
                <input
                  {...field}
                  value={field.value ?? ""}
                  type="number"
                  min="0"
                  className="form-input-custom w-full"
                  placeholder={t('placeholders.bathrooms')}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

      </div>
    </div>
  );
};

export const SectionDMarketing = () => {
  const { t, i18n } = useTranslation();
  const { control, watch } = useFormContext<PropertyFormValues>();
  const saleType = watch("sale_type");

  return (
    <div className="bg-card p-6 rounded-2xl border border-border space-y-6 shadow-sm">
      <h2 className="text-xl font-bold text-foreground mb-4 border-b border-border pb-2">
        {t('form.sections.marketing')}
      </h2>

      {saleType === "resale" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-4 bg-secondary/20 rounded-xl border border-border">
          <FormField
            control={control}
            name="owner_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{i18n.language === 'ar' ? 'اسم المالك' : 'Owner Name'}</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full"
                    placeholder={t('placeholders.ownerName')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="owner_phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{i18n.language === 'ar' ? 'رقم هاتف المالك' : 'Owner Phone'}</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full"
                    placeholder={t('placeholders.ownerPhone')}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      )}
      
      <Tabs defaultValue="en" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="en" className="font-bold">English (EN)</TabsTrigger>
          <TabsTrigger value="ar" className="font-bold">Arabic (AR)</TabsTrigger>
        </TabsList>
        
        <TabsContent value="en" className="space-y-6">
          <FormField
            control={control}
            name="location_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location (English) *</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    className="form-input-custom w-full text-start"
                    maxLength={200}
                    placeholder="Enter property location in English..."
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
                      className="form-input-custom w-full text-start"
                      maxLength={200}
                      placeholder="Enter developer name in English..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={control}
            name="description_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Description (English)</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full text-start"
                    rows={6}
                    maxLength={2000}
                    placeholder="Describe the property features, views, neighborhood in English..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </TabsContent>

        <TabsContent value="ar" className="space-y-6" dir="rtl">
          <FormField
            control={control}
            name="location_ar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الموقع (Location) *</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    className="form-input-custom w-full text-end"
                    maxLength={200}
                    placeholder="أدخل موقع العقار بالعربية..."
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
                      className="form-input-custom w-full text-end"
                      maxLength={200}
                      placeholder="أدخل اسم المطور بالعربية..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={control}
            name="description_ar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الوصف المفصل (Description)</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    value={field.value || ""}
                    className="form-input-custom w-full text-end"
                    rows={6}
                    maxLength={2000}
                    placeholder="صف مميزات العقار، الإطلالة، الحي بالعربية..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
