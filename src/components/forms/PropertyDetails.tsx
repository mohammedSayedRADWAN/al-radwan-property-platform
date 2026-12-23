import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import type { PropertyFormValues } from "./PropertySchema";
import { useTranslation } from "react-i18next";

export const PropertyDetails = () => {
  const { t } = useTranslation();
  const { control, watch } = useFormContext<PropertyFormValues>();
  const paymentMethod = watch("payment_method");

  return (
    <>
      {/* Real Estate Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {/* property_type has been moved to PropertyBasicInfo */}

        <FormField
          control={control}
          name="area_sqm"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('form.details.area')}</FormLabel>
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
              <FormLabel>{t('form.details.beds')}</FormLabel>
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
              <FormLabel>{t('form.details.baths')}</FormLabel>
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

      {/* Payment Method */}
      <div className="bg-secondary/20 p-5 rounded-xl border border-border space-y-4 my-6">
        <FormField
          control={control}
          name="payment_method"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>{t('form.details.payment')}</FormLabel>
              <FormControl>
                <div className="flex flex-wrap gap-4">
                  {["cash", "installments", "both"].map((method) => (
                    <label
                      key={method}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border cursor-pointer transition-all ${
                        field.value === method
                          ? "bg-primary/10 border-primary text-primary font-medium"
                          : "bg-background border-border hover:border-primary/50"
                      }`}
                    >
                      <input
                        type="radio"
                        {...field}
                        value={method}
                        checked={field.value === method}
                        className="sr-only"
                      />
                      <span>
                        {method === "cash"
                          ? t('form.details.cash')
                          : method === "installments"
                          ? t('form.details.installments')
                          : t('form.details.both')}
                      </span>
                    </label>
                  ))}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {paymentMethod !== "cash" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
            <FormField
              control={control}
              name="down_payment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('form.details.downPayment')} *</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      value={field.value ?? ""}
                      type="number"
                      min="0"
                      className="form-input-custom bg-background w-full"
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
                  <FormLabel>{t('form.details.years')} *</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      value={field.value ?? ""}
                      type="number"
                      min="1"
                      max="30"
                      className="form-input-custom bg-background w-full"
                      placeholder={t('placeholders.installments_years')}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        )}
      </div>

      {/* Description has been moved to PropertyBasicInfo */}
    </>
  );
};
