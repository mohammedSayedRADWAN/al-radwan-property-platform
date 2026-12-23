import type { Tables } from "@/integrations/supabase/types";
import { Heart, MapPin, BedDouble, Bath, Maximize, Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { formatCurrency } from "@/utils/formatters";
import { useTranslation } from "react-i18next";

type Property = Tables<"properties">;

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const PropertyCard = ({ property }: { property: Property }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const mainImage = property.images?.[0] || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop";

  const title = i18n.language === 'ar' 
    ? (property.title_ar || property.title_en || property.title)
    : (property.title_en || property.title_ar || property.title);
    
  const location = i18n.language === 'ar' 
    ? (property.location_ar || property.location_en || property.location)
    : (property.location_en || property.location_ar || property.location);
    
  const developer_name = i18n.language === 'ar' 
    ? (property.developer_name_ar || property.developer_name_en || property.developer_name)
    : (property.developer_name_en || property.developer_name_ar || property.developer_name);

  return (
    <Link to={`/property/${property.id}`} className="group block no-underline outline-none">
      <div className={`relative flex flex-col h-full bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-xl transition-all duration-300 ${property.status === 'sold' ? 'grayscale blur-[2px] opacity-80 transition-none hover:shadow-sm' : ''}`}>
        
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={mainImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2 pr-20">
            {property.status && property.status !== 'available' && property.status !== 'sale' && (
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-sm capitalize ${
                property.status === 'sold' ? 'bg-red-500 text-white' : 'bg-white/90 text-orange-700'
              }`}>
                {property.status === 'sold' ? t('propertyCard.statusSold') : property.status}
              </span>
            )}
            {property.payment_method === 'cash' || property.payment_method === 'both' ? (
              <span className="text-xs font-bold px-3 py-1.5 rounded-full shadow-sm bg-emerald-500 text-white">
                {t('common.cash')}
              </span>
            ) : null}
            {property.payment_method === 'installments' || property.payment_method === 'both' ? (
              <span className="text-xs font-bold px-3 py-1.5 rounded-full shadow-sm bg-[#ff5a3c] text-white">
                {t('common.installments')}
              </span>
            ) : null}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
            <button 
              type="button" 
              aria-label="Save to favorites"
              className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-red-500 transition-all shadow-sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Heart className="w-4 h-4 text-foreground/70 hover:text-red-500 transition-colors" />
            </button>
            
            <div className="flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
              <button 
                type="button" 
                aria-label="View property details"
                className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all transform hover:scale-110"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate(`/property/${property.id}`);
                }}
              >
                <Eye className="w-4 h-4" />
              </button>
              <a 
                href={`https://wa.me/201106033676?text=${encodeURIComponent(`I'm interested in: ${title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact on WhatsApp about this property"
                className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#25D366]/90 transition-all transform hover:scale-110"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <WhatsAppIcon className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-5 flex flex-col flex-1">
          <div className="mb-2 flex flex-col gap-1">
            {developer_name && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary/80">
                {developer_name}
              </span>
            )}
            <h3 className="text-lg font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </div>
          
          <p className="flex items-center gap-1.5 text-muted-foreground text-sm flex-1 mb-4">
            <MapPin className="w-4 h-4 text-primary/70 shrink-0" />
            <span className="truncate">{location}</span>
          </p>

          <div className="flex flex-wrap gap-3 mb-4 mt-auto">
            {property.bedrooms ? (
              <span className="flex text-[12px] font-semibold bg-muted text-muted-foreground px-2 py-1.5 rounded-md items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5" />
                {t('propertyCard.beds', { count: property.bedrooms })}
              </span>
            ) : null}
            {property.bathrooms ? (
              <span className="flex text-[12px] font-semibold bg-muted text-muted-foreground px-2 py-1.5 rounded-md items-center gap-1.5">
                <Bath className="w-3.5 h-3.5" />
                {t('propertyCard.baths', { count: property.bathrooms })}
              </span>
            ) : null}
            {property.area_sqm ? (
              <span className="flex text-[12px] font-semibold bg-muted text-muted-foreground px-2 py-1.5 rounded-md items-center gap-1.5">
                <Maximize className="w-3.5 h-3.5" />
                {t('propertyCard.area', { sqm: property.area_sqm })}
              </span>
            ) : null}
          </div>

          {/* Footer: Price */}
          <div className="border-t border-border/50 pt-4 mt-auto">
            <p className="text-xl font-black text-foreground" data-testid="property-price">
              {formatCurrency(property.price)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
