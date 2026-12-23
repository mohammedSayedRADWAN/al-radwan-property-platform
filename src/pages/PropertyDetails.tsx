import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useProperties } from "@/hooks/useProperties";
import PropertyCard from "@/components/PropertyCard";
import {
  MapPin, ArrowLeft, Loader2, Phone, Tag, Building2,
  PlaySquare, Bed, Bath, Maximize, Car, Snowflake, TreeDeciduous,
  CheckCircle2, Info, Home,
  ChevronLeft, ChevronRight, X
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch the specific property
  const { data: property, isLoading, error } = useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      if (!id) throw new Error("Property ID is required");
      const { data, error } = await supabase
        .from("properties")
        .select(
          "id,title,title_ar,title_en,location,location_ar,location_en," +
          "full_description,description_ar,description_en," +
          "price,down_payment,area_sqm,bedrooms,bathrooms,installments_years," +
          "property_type,property_type_ar,property_type_en," +
          "sale_type,status,payment_method,ref_number," +
          "developer_name,developer_name_ar,developer_name_en," +
          "compound_id,amenities,images,video_urls," +
          "created_at,updated_at,is_deleted"
        )
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as unknown as import("@/integrations/supabase/types").Tables<"properties">;
    },
    enabled: !!id,
    staleTime: 0,
    gcTime: 0,
  });

  // Fetch all properties for the Related Properties section
  const { data: allProperties } = useProperties();

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex flex-col items-center justify-center py-32">
          <Loader2 className="w-12 h-12 animate-spin text-primary mb-6" />
          <p className="text-muted-foreground animate-pulse text-lg">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="bg-red-50 p-12 rounded-3xl inline-block border border-red-100">
            <h2 className="text-3xl font-bold text-red-900 mb-4">{t('propertyDetails.notFound')}</h2>
            <p className="text-red-700/80 mb-8 max-w-md mx-auto">{t('propertyDetails.notFoundDesc')}</p>
            <Link to="/" className="inline-flex items-center gap-2 bg-red-900 text-white px-6 py-3 rounded-full hover:bg-red-800 transition-colors font-medium">
              <ArrowLeft className="w-5 h-5 rtl:rotate-180" /> {t('propertyDetails.backToSearch')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const allVideos = Array.isArray((property as any).video_urls) && (property as any).video_urls.length > 0
    ? (property as any).video_urls
    : [];

  // Exact UI match for mapped icons based on keywords from the legacy HTML JS
  const getIcon = (amenity: string) => {
    const lower = amenity.toLowerCase();
    if (lower.includes('bed') || lower.includes('نوم') || lower.includes('غرفة')) return <Bed className="w-5 h-5 text-[#c5a47e]" />;
    if (lower.includes('bath') || lower.includes('حمام')) return <Bath className="w-5 h-5 text-[#c5a47e]" />;
    if (lower.includes('area') || lower.includes('مساحة') || lower.includes('متر') || lower.includes('sqm')) return <Maximize className="w-5 h-5 text-[#c5a47e]" />;
    if (lower.includes('garage') || lower.includes('سائق')) return <Car className="w-5 h-5 text-[#c5a47e]" />;
    if (lower.includes('ac') || lower.includes('air') || lower.includes('تكييف')) return <Snowflake className="w-5 h-5 text-[#c5a47e]" />;
    if (lower.includes('garden') || lower.includes('حديقة') || lower.includes('تراس')) return <TreeDeciduous className="w-5 h-5 text-[#c5a47e]" />;
    return <CheckCircle2 className="w-5 h-5 text-[#c5a47e]" />;
  };

  const relatedProperties = allProperties?.filter(p => p.id !== property.id).slice(0, 4) || [];

  const title = i18n.language === 'ar' 
    ? ((property as any).title_ar || (property as any).title_en || property.title)
    : ((property as any).title_en || (property as any).title_ar || property.title);
    
  const location = i18n.language === 'ar' 
    ? ((property as any).location_ar || (property as any).location_en || property.location)
    : ((property as any).location_en || (property as any).location_ar || property.location);
    
  const description = i18n.language === 'ar' 
    ? ((property as any).description_ar || (property as any).description_en || property.full_description)
    : ((property as any).description_en || (property as any).description_ar || property.full_description);

  return (
    <div className="w-full pb-24 lg:pb-12 bg-[#f8f9fa]">

      {/* Breadcrumb Header */}
      <div
        className="w-full relative py-20 bg-center bg-cover border-b-4 border-primary"
        style={{ backgroundImage: "url('/img/bg/1_scaled.jpg')" }}
      >
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm" />
        <div className="container mx-auto px-4 relative z-10 text-left rtl:text-right">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            {t('propertyDetails.title')}
          </h1>
          <div className="flex items-center gap-2 text-gray-800 font-bold">
            <Link to="/" className="text-primary flex items-center gap-2 hover:underline">
              <Home className="w-4 h-4" /> {t('navbar.home')}
            </Link>
            <span>/</span>
            <span>{t('propertyDetails.title')}</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-[1400px]">
        {/* Gallery Grid */}
        {property.images && property.images.length > 0 ? (
          <div className={`grid gap-2 h-[300px] md:h-[500px] mb-8 rounded-2xl overflow-hidden ${property.images.length === 1 ? 'grid-cols-1' :
              property.images.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                property.images.length === 3 ? 'grid-cols-1 md:grid-cols-3 md:grid-rows-2' :
                  'grid-cols-1 md:grid-cols-4 md:grid-rows-2'
            }`} dir="ltr">

            {/* Gallery images logic preserved... */}
            <div
              className={`relative overflow-hidden group cursor-pointer h-full ${property.images.length >= 3 ? 'md:col-span-2 md:row-span-2' : 'col-span-1'
                }`}
              onClick={() => { setCurrentImageIndex(0); setLightboxOpen(true); }}
            >
              <img src={property.images[0]} alt="Main view" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            {property.images.slice(1, 5).map((img, idx) => (
              <div
                key={idx}
                className="hidden md:block relative overflow-hidden group cursor-pointer h-full"
                onClick={() => { setCurrentImageIndex(idx + 1); setLightboxOpen(true); }}
              >
                <img src={img} alt={`Gallery ${idx + 2}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                {idx === 3 && property.images.length > 5 && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center transition-all duration-300 group-hover:bg-black/60">
                    <span className="text-white font-bold text-2xl md:text-3xl tracking-wide drop-shadow-md">
                      +{property.images.length - 5} {i18n.language === 'ar' ? 'صور' : 'images'}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="h-[300px] md:h-[500px] mb-8 w-full bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center text-gray-400 shadow-sm">
            <Building2 className="w-12 h-12 opacity-50 mb-2" />
          </div>
        )}

        {/* Lightbox Overlay */}
        {lightboxOpen && property?.images && (
          <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-in fade-in duration-300" dir="ltr">
            <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-3xl scale-110" style={{ backgroundImage: `url(${property.images[currentImageIndex]})` }} />
            <button onClick={() => setLightboxOpen(false)} className="absolute top-6 right-6 z-[110] text-gray-300 hover:text-white bg-black/40 hover:bg-black/60 backdrop-blur-md p-3 rounded-full border border-white/10"><X className="w-8 h-8" /></button>
            <button onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(prev => prev === 0 ? property.images.length - 1 : prev - 1); }} className="absolute left-4 md:left-8 z-[110] text-white bg-black/50 p-4 rounded-full border border-white/20"><ChevronLeft className="w-8 h-8" /></button>
            <div className="relative w-full h-full max-w-7xl max-h-screen px-4 md:px-24 flex items-center justify-center" onClick={() => setLightboxOpen(false)}>
              <img src={property.images[currentImageIndex]} alt="Gallery" className="max-w-full max-h-[90vh] object-contain z-10" onClick={(e) => e.stopPropagation()} />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-5 py-2 rounded-full font-bold tracking-widest text-sm z-20">
                {currentImageIndex + 1} / {property.images.length}
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(prev => prev === property.images.length - 1 ? 0 : prev + 1); }} className="absolute right-4 md:right-8 z-[110] text-white bg-black/50 p-4 rounded-full border border-white/20"><ChevronRight className="w-8 h-8" /></button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Info Card */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.05)] border border-[#f0f0f0] mt-5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-[#222] mb-2">{title}</h1>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" /> {location}
                  </p>
                </div>
                <div className="flex flex-col gap-2 items-end rtl:items-start">
                  <div className="bg-[#ff5a3c] text-white px-8 py-3 rounded-full text-2xl font-bold shadow-[0_4px_15px_rgba(255,90,60,0.3)] whitespace-nowrap">
                    {typeof property.price === 'number' ? `${property.price.toLocaleString()} ${t('propertyCard.priceSuffix')}` : property.price}
                  </div>
                  {(property.payment_method === 'installments' || property.payment_method === 'both') && property.down_payment && property.installments_years && (
                    <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
                      {t('propertyDetails.downPayment')}: {property.down_payment.toLocaleString()} - {t('propertyDetails.installments', { years: property.installments_years })}
                    </div>
                  )}
                  {property.payment_method === 'cash' && (
                    <div className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
                      {t('propertyDetails.cashOnly')}
                    </div>
                  )}
                </div>
              </div>

              {/* Amenities Box */}
              <div className="bg-[#f8f9fa] p-4 rounded-xl border border-dashed border-[#c5a47e] flex flex-wrap gap-6 my-6">
                {property.amenities && property.amenities.length > 0 ? (
                  property.amenities.map((amenity: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 font-bold text-[#444]">
                      {getIcon(amenity)}
                      <span>{amenity}</span>
                    </div>
                  ))
                ) : (
                  <span className="text-muted text-sm">{t('propertyDetails.noAmenities')}</span>
                )}
              </div>

              <hr className="my-8 border-gray-100" />

              {/* Description */}
              <div>
                <h4 className="flex items-center gap-2 text-[#ff5a3c] font-bold text-xl mb-4 border-l-4 rtl:border-l-0 rtl:border-r-4 border-[#ff5a3c] pl-4 rtl:pl-0 rtl:pr-4">
                  <Info className="w-5 h-5" /> {t('propertyDetails.description')}
                </h4>
                <p className="text-lg leading-relaxed text-[#555] text-justify whitespace-pre-line">
                  {description || t('common.loading')}
                </p>
              </div>
            </div>

            {/* Video Section */}
            {allVideos.length > 0 && (
              <div className="bg-white p-8 rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.05)] border border-[#f0f0f0]">
                <div className="flex items-center gap-3 mb-6">
                  <PlaySquare className="w-6 h-6 text-[#ff5a3c]" />
                  <h4 className="text-[#ff5a3c] font-bold text-xl border-l-4 rtl:border-l-0 rtl:border-r-4 border-[#ff5a3c] pl-4 rtl:pl-0 rtl:pr-4">{t('propertyDetails.videoTour')}</h4>
                </div>
                <div className="space-y-6">
                  {allVideos.map((url: string, index: number) => (
                    <div key={index} className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
                      <iframe 
                        src={url.includes('embed/') ? url : (url.includes('v=') ? `https://www.youtube.com/embed/${url.split('v=')[1].split('&')[0]}` : url)} 
                        className="w-full h-full border-0" 
                        allowFullScreen 
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-[0_5px_20px_rgba(0,0,0,0.05)] border border-[#f0f0f0] sticky top-24">
              <div className="mb-6 border-b border-gray-100 pb-6 text-center">
                <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-2">{t('propertyDetails.price')}</p>
                <p className="text-3xl font-black text-[#ff5a3c]">{typeof property.price === 'number' ? `${property.price.toLocaleString()} ${t('propertyCard.priceSuffix')}` : property.price}</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <a href={`https://wa.me/201106033676?text=Interested in ${title}`} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#1DA851] text-white rounded-xl w-full flex items-center justify-center gap-3 py-4 font-bold text-lg transition-transform hover:scale-105 shadow-md">
                  {t('propertyDetails.contactWhatsApp')} <Phone className="w-5 h-5 rtl:rotate-180" />
                </a>
                <a href={`tel:+201106033676`} className="bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl w-full flex items-center justify-center gap-3 py-4 font-bold text-lg transition-colors">
                  {t('propertyDetails.callNow')} <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Properties */}
        {relatedProperties.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border/50">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "var(--font-display)" }}>{t('propertyDetails.relatedProperties')}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProperties.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-safe flex items-center justify-between z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{t('propertyDetails.price')}</span>
          <span className="text-xl font-black text-[#ff5a3c] truncate max-w-[150px]">{typeof property.price === 'number' ? `${property.price.toLocaleString()} ${t('propertyCard.priceSuffix')}` : property.price}</span>
        </div>
        <div className="flex gap-2">
          <a href={`tel:+201106033676`} className="w-12 h-12 bg-gray-100 text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Phone className="w-5 h-5" />
          </a>
          <a href={`https://wa.me/201106033676?text=Interested in ${title}`} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-6 h-12 rounded-full flex items-center justify-center font-bold shadow-md hover:bg-[#1DA851] transition-colors">
            {i18n.language === 'ar' ? 'واتساب' : 'WhatsApp'}
          </a>
        </div>
      </div>
    </div>
  );
}
