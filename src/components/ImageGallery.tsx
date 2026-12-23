import React, { useState } from "react";
import { Grid2X2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface ImageGalleryProps {
  images: string[];
}

const FALLBACK_IMAGE = "/img/bg/1_scaled.jpg";

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  // 1. Pad images to ensure EXACTLY 5 for the 1+4 Grid Layout
  const displayImages = [...images];
  while (displayImages.length < 5) {
    displayImages.push(FALLBACK_IMAGE);
  }

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  return (
    <div className="w-full">
      {/* 1+4 Grid Layout exactly like PropertyDetails.tsx */}
      <div 
        className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[450px] md:h-[500px] rounded-2xl overflow-hidden relative"
        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Left/Main Side: One large featured image */}
        <div 
          className="relative overflow-hidden group cursor-pointer h-full md:col-span-2 md:row-span-2"
          onClick={() => openLightbox(0)}
        >
          <img 
            src={displayImages[0]} 
            onError={handleImageError} 
            alt="Featured View" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Right Side: 2x2 grid of smaller images */}
        {displayImages.slice(1, 5).map((img, idx) => (
          <div
            key={idx}
            className="hidden md:block relative overflow-hidden group cursor-pointer h-full col-span-1 row-span-1"
            onClick={() => openLightbox(idx + 1)}
          >
            <img 
              src={img} 
              onError={handleImageError} 
              alt={`Gallery Thumbnail ${idx + 2}`} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>
        ))}

        {/* 'See All Photos' Button */}
        <button
          className="absolute bottom-4 end-4 md:bottom-6 md:end-6 bg-white/80 backdrop-blur-md text-gray-900 font-bold shadow-lg gap-2 rounded-xl px-5 py-3 border border-white/50 transition-all hover:-translate-y-1 hover:bg-white z-10 flex items-center"
          onClick={() => openLightbox(0)}
        >
          <Grid2X2 size={18} className="me-2" />
          {t('compound.viewGallery', 'View Gallery')} ({displayImages.length})
        </button>
      </div>

      {/* Lightbox / Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-in fade-in duration-300" dir="ltr">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40 blur-3xl scale-110" 
            style={{ backgroundImage: `url(${displayImages[activeIndex]})` }} 
          />
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-6 right-6 z-[110] text-gray-300 hover:text-white bg-black/40 hover:bg-black/60 backdrop-blur-md p-3 rounded-full border border-white/10"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              setActiveIndex(prev => prev === 0 ? displayImages.length - 1 : prev - 1); 
            }} 
            className="absolute left-4 md:left-8 z-[110] text-white bg-black/50 p-4 rounded-full border border-white/20 hover:bg-black/70 transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <div 
            className="relative w-full h-full max-w-7xl max-h-screen px-4 md:px-24 flex items-center justify-center" 
            onClick={() => setIsOpen(false)}
          >
            <img 
              src={displayImages[activeIndex]} 
              onError={handleImageError}
              alt="Gallery Preview" 
              className="max-w-full max-h-[90vh] object-contain z-10" 
              onClick={(e) => e.stopPropagation()} 
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-black px-5 py-2 rounded-full font-bold tracking-widest text-sm z-20 shadow-xl">
              {activeIndex + 1} / {displayImages.length}
            </div>
          </div>
          
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              setActiveIndex(prev => prev === displayImages.length - 1 ? 0 : prev + 1); 
            }} 
            className="absolute right-4 md:right-8 z-[110] text-white bg-black/50 p-4 rounded-full border border-white/20 hover:bg-black/70 transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
