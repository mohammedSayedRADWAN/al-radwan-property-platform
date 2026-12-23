import React, { useState, useEffect } from "react";
import { Search, Filter, Home, DollarSign, BedDouble, ChevronDown, X, MapPin, CircleDollarSign, SlidersHorizontal, Bath } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface FilterState {
  searchTerm: string;
  propertyType: string;
  minPrice: number | "";
  maxPrice: number | "";
  bedrooms: number | "";
  bathrooms: number | "";
  saleType: string;
  status: string;
  sortBy: string;
}

interface SearchFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}

export default function SearchFilters({ filters, setFilters }: SearchFiltersProps) {
  const { t, i18n } = useTranslation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if any filter value has changed before updating parent
      const isModified = Object.entries(localFilters).some(([key, value]) => 
        filters[key as keyof FilterState] !== value
      );
      
      if (isModified) {
        setFilters(localFilters);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localFilters, filters, setFilters]);

  const updateFilter = (key: keyof FilterState, value: any) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    const emptyFilters: FilterState = {
      searchTerm: "",
      propertyType: "all",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      bathrooms: "",
      saleType: "all",
      status: "all",
      sortBy: "newest",
    };
    setLocalFilters(emptyFilters);
    setFilters(emptyFilters);
    setIsMobileOpen(false);
  };

  const propertyTypes = [
    { value: "all", label: t('search.propertyType.all') },
    { value: "Apartment", label: t('search.propertyType.apartment') },
    { value: "Villa", label: t('search.propertyType.villa') },
    { value: "Office", label: t('search.propertyType.office') },
    { value: "Commercial", label: t('search.propertyType.commercial') },
  ];

  const saleTypes = [
    { value: "all", label: t('search.saleType.all') },
    { value: "primary", label: t('search.saleType.primary') },
    { value: "resale", label: t('search.saleType.resale') },
  ];

  const statuses = [
    { value: "all", label: t('search.status.all') },
    { value: "available", label: t('search.status.available') },
    { value: "reserved", label: t('search.status.reserved') },
    { value: "sold", label: t('search.status.sold') },
  ];

  const countOptions = [1, 2, 3, 4];

  return (
    <>
      <div className="hidden md:block sticky top-6 z-50 max-w-6xl mx-auto px-4 md:px-6 transition-all duration-300 w-full mb-8">
        <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-full flex items-center border border-white/60 p-1.5 relative">
          
          <div className="flex-1 flex items-center gap-3 px-6 hover:bg-gray-50/80 transition-colors focus-within:bg-white rounded-r-full h-14 cursor-text rtl:rounded-l-none rtl:rounded-r-full ltr:rounded-r-none ltr:rounded-l-full">
            <MapPin className="text-primary w-5 h-5 shrink-0" />
            <input 
              type="text" 
              placeholder={t('search.placeholder')} 
              className="w-full bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 font-medium text-sm"
              value={localFilters.searchTerm}
              onChange={(e) => updateFilter("searchTerm", e.target.value)}
            />
          </div>

          <div className="w-[1px] h-10 bg-gray-200" />

          <div className="flex-1 flex items-center gap-3 px-6 hover:bg-gray-50/80 transition-colors focus-within:bg-white h-14 relative group">
            <Home className="text-primary w-5 h-5 shrink-0" />
            <div className="relative w-full">
              <Select value={localFilters.propertyType} onValueChange={(val) => updateFilter("propertyType", val)}>
                <SelectTrigger className="w-full bg-transparent border-none text-gray-700 focus:ring-0 focus:ring-offset-0 text-sm py-0 h-auto font-medium shadow-none pr-8 px-0">
                  <SelectValue placeholder={t('search.propertyType.label')} />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                  {propertyTypes.map(type => (
                    <SelectItem key={type.value} value={type.value} className="py-2.5 focus:bg-primary/10 focus:text-primary transition-colors cursor-pointer rounded-lg">
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="w-[1px] h-10 bg-gray-200" />

          <div className="flex-1 flex items-center gap-3 px-6 hover:bg-gray-50/80 transition-colors focus-within:bg-white h-14 rounded-l-full rtl:rounded-r-none rtl:rounded-l-full ltr:rounded-l-none ltr:rounded-r-full">
            <CircleDollarSign className="text-primary w-5 h-5 shrink-0" />
            <div className="flex items-center gap-2 w-full">
              <input 
                type="number" 
                placeholder={t('search.price.min')} 
                className="w-full bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
                value={localFilters.minPrice}
                onChange={(e) => updateFilter("minPrice", e.target.value ? Number(e.target.value) : "")}
              />
              <span className="text-gray-300">-</span>
              <input 
                type="number" 
                placeholder={t('search.price.max')} 
                className="w-full bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
                value={localFilters.maxPrice}
                onChange={(e) => updateFilter("maxPrice", e.target.value ? Number(e.target.value) : "")}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 px-1" dir={i18n.language === 'ar' ? 'ltr' : 'rtl'}>
            <button 
              onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
              className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors ${isAdvancedOpen ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:text-primary hover:bg-gray-100'}`}
              title={t('search.filters.advanced')}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
            <button 
              className="w-14 h-14 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30 hover:scale-105 shrink-0"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop Advanced Filters Dropdown - Luxury Design */}
        <div className={`mt-4 bg-white/95 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden transition-all duration-500 border border-white/60 ${isAdvancedOpen ? 'max-h-[800px] opacity-100 p-8' : 'max-h-0 opacity-0 p-0 border-transparent'}`}>
           <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
             <div className="flex items-center gap-3">
               <SlidersHorizontal className="w-5 h-5 text-primary" />
               <h3 className="font-bold text-xl text-foreground" style={{ fontFamily: 'var(--font-display)' }}>{t('search.filters.additional')}</h3>
             </div>
             <button onClick={clearFilters} className="text-sm text-muted-foreground hover:text-primary font-bold hover:underline transition-colors">{t('search.filters.reset')}</button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="relative w-full">
                <label className="block text-xs font-bold text-muted-foreground mb-3 uppercase ltr:tracking-widest opacity-80">{t('search.saleType.label')}</label>
                <Select value={localFilters.saleType} onValueChange={(val) => updateFilter("saleType", val)}>
                  <SelectTrigger className="w-full px-5 py-6 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-inner text-base font-medium h-auto">
                    <SelectValue placeholder={t('search.saleType.label')} />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                    {saleTypes.map(type => (
                      <SelectItem key={type.value} value={type.value} className="py-3 font-medium text-base">
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="relative w-full">
                <label className="block text-xs font-bold text-muted-foreground mb-3 uppercase ltr:tracking-widest opacity-80">{t('search.status.label')}</label>
                <Select value={localFilters.status} onValueChange={(val) => updateFilter("status", val)}>
                  <SelectTrigger className="w-full px-5 py-6 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-inner text-base font-medium h-auto">
                    <SelectValue placeholder={t('search.status.label')} />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                    {statuses.map(type => (
                      <SelectItem key={type.value} value={type.value} className="py-3 font-medium text-base">
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-full">
                <label className="block text-xs font-bold text-muted-foreground mb-3 uppercase ltr:tracking-widest opacity-80">{t('search.beds')}</label>
                <div className="flex items-center gap-1 bg-gray-50 p-1.5 rounded-2xl shadow-inner border border-gray-100">
                  {countOptions.map(num => (
                    <button key={`bed-${num}`} onClick={() => updateFilter("bedrooms", localFilters.bedrooms === num ? "" : num)} className={`flex-1 py-3 rounded-xl text-base font-bold transition-all ${localFilters.bedrooms === num ? "bg-primary text-white shadow-md scale-[1.02]" : "hover:bg-white hover:text-foreground text-gray-500 hover:shadow-sm"}`}>{num}+</button>
                  ))}
                </div>
              </div>

              <div className="w-full">
                <label className="block text-xs font-bold text-muted-foreground mb-3 uppercase ltr:tracking-widest opacity-80">{t('search.baths')}</label>
                <div className="flex items-center gap-1 bg-gray-50 p-1.5 rounded-2xl shadow-inner border border-gray-100">
                  {countOptions.map(num => (
                    <button key={`bath-${num}`} onClick={() => updateFilter("bathrooms", localFilters.bathrooms === num ? "" : num)} className={`flex-1 py-3 rounded-xl text-base font-bold transition-all ${localFilters.bathrooms === num ? "bg-primary text-white shadow-md scale-[1.02]" : "hover:bg-white hover:text-foreground text-gray-500 hover:shadow-sm"}`}>{num}+</button>
                  ))}
                </div>
              </div>
           </div>
           
           <div className="mt-8 border-t border-gray-100 pt-8 flex items-end justify-between gap-6">
             <div className="relative w-full max-w-xs">
               <label className="block text-xs font-bold text-muted-foreground mb-3 uppercase ltr:tracking-widest opacity-80">{t('search.sortBy.label')}</label>
                 <Select value={localFilters.sortBy} onValueChange={(val) => updateFilter("sortBy", val)}>
                   <SelectTrigger className="w-full px-5 py-6 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-inner text-base font-medium h-auto">
                     <SelectValue placeholder={t('search.sortBy.label')} />
                   </SelectTrigger>
                   <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                     <SelectItem value="newest" className="py-3 font-medium text-base">{t('search.sortBy.newest')}</SelectItem>
                     <SelectItem value="price-asc" className="py-3 font-medium text-base">{t('search.sortBy.priceAsc')}</SelectItem>
                     <SelectItem value="price-desc" className="py-3 font-medium text-base">{t('search.sortBy.priceDesc')}</SelectItem>
                   </SelectContent>
                 </Select>
             </div>
             
             <button onClick={() => setIsAdvancedOpen(false)} className="px-10 py-4 bg-primary text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(255,165,0,0.3)] hover:shadow-[0_15px_30px_rgba(255,165,0,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg h-[56px]">
               <Search className="w-5 h-5 shrink-0" /> {t('search.filters.apply')}
             </button>
           </div>
        </div>
      </div>

      {/* Floating CTA for Mobile App-like Experience */}
      <div className="md:hidden fixed bottom-6 left-0 right-0 z-50 px-4 pointer-events-none drop-shadow-2xl">
        <button 
           onClick={() => setIsMobileOpen(true)}
           className="w-full bg-white/95 backdrop-blur-xl text-foreground font-bold text-lg flex items-center justify-center gap-3 border border-gray-200 py-4 px-6 rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all pointer-events-auto"
         >
           <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white shadow-sm">
             <Search className="w-4 h-4" />
           </div>
           {t('search.filters.mobileCta')}
         </button>
      </div>

      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-[100] flex flex-col justify-end pointer-events-none">
           {/* Dark Overlay */}
           <div 
             className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity pointer-events-auto cursor-pointer" 
             onClick={() => setIsMobileOpen(false)}
           />
           
           {/* Bottom Sheet Modal */}
           <div className="relative w-full max-h-[90vh] bg-white rounded-t-[2.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.2)] flex flex-col pointer-events-auto transform transition-transform duration-500 ease-out translate-y-0">
             
             {/* Drag Handle & Header */}
             <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 pt-4 pb-4 px-6 border-b border-gray-100 rounded-t-[2.5rem]">
               <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-4" />
               <div className="flex items-center justify-between">
                 <div>
                   <h2 className="font-bold text-2xl text-foreground" style={{ fontFamily: 'var(--font-display)' }}>{t('search.filters.mobileCta')}</h2>
                   <p className="text-sm text-muted-foreground">{t('search.filters.additional')}</p>
                 </div>
                 <button onClick={() => setIsMobileOpen(false)} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-foreground hover:bg-gray-200 transition-colors">
                   <X className="w-5 h-5" />
                 </button>
               </div>
             </div>
             
             {/* Scrollable Content */}
             <div className="flex-1 overflow-y-auto p-6 space-y-8">
               <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase ltr:tracking-widest opacity-80 mb-3">{t('search.placeholder')}</label>
                  <div className="relative group">
                    <input type="text" placeholder={t('search.placeholder')} className="w-full px-5 py-4 rtl:pr-14 ltr:pl-14 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all shadow-inner text-foreground font-medium" value={localFilters.searchTerm} onChange={(e) => updateFilter("searchTerm", e.target.value)} />
                    <MapPin className="absolute rtl:right-5 ltr:left-5 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors pointer-events-none" />
                  </div>
               </div>

               <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase ltr:tracking-widest opacity-80 mb-3">{t('search.propertyType.label')}</label>
                  <div className="relative">
                     <div className="flex items-center gap-3 px-5 py-2.5 bg-gray-50 border border-transparent focus-within:bg-white focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 rounded-2xl transition-all shadow-inner">
                        <Home className="text-primary w-5 h-5 shrink-0" />
                        <Select value={localFilters.propertyType} onValueChange={(val) => updateFilter("propertyType", val)}>
                          <SelectTrigger className="w-full bg-transparent border-none text-foreground focus:ring-0 focus:ring-offset-0 text-base py-2 px-0 h-auto font-medium shadow-none">
                            <SelectValue placeholder={t('search.propertyType.label')} />
                          </SelectTrigger>
                          <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                            {propertyTypes.map(t => (
                              <SelectItem key={t.value} value={t.value} className="py-3 font-medium text-base">
                                {t.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                     </div>
                  </div>
               </div>

               <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase ltr:tracking-widest opacity-80 mb-3">{t('search.price.min')} - {t('search.price.max')}</label>
                  <div className="flex items-center gap-4">
                     <div className="relative w-full">
                       <input type="number" placeholder={t('search.price.min')} className="w-full pl-5 pr-12 rtl:pr-12 rtl:pl-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none shadow-inner font-medium transition-all" value={localFilters.minPrice} onChange={(e) => updateFilter("minPrice", e.target.value ? Number(e.target.value) : "")} />
                       <CircleDollarSign className="absolute right-4 rtl:right-auto rtl:left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                     </div>
                     <span className="text-gray-300 font-bold">-</span>
                     <div className="relative w-full">
                       <input type="number" placeholder={t('search.price.max')} className="w-full pl-5 pr-12 rtl:pr-12 rtl:pl-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none shadow-inner font-medium transition-all" value={localFilters.maxPrice} onChange={(e) => updateFilter("maxPrice", e.target.value ? Number(e.target.value) : "")} />
                       <CircleDollarSign className="absolute right-4 rtl:right-auto rtl:left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                     </div>
                  </div>
               </div>

               <div>
                  <label className="block text-xs font-bold text-muted-foreground uppercase ltr:tracking-widest opacity-80 mb-3">{t('search.beds')} &amp; {t('search.baths')}</label>
                  <div className="flex gap-4">
                     <div className="flex-1 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 flex shadow-inner">
                       {countOptions.map(num => (
                         <button key={`mbed-${num}`} onClick={() => updateFilter("bedrooms", localFilters.bedrooms === num ? "" : num)} className={`flex-1 py-3 rounded-xl text-base font-bold transition-all ${localFilters.bedrooms === num ? "bg-primary text-white shadow-md scale-[1.02]" : "text-gray-500 hover:text-foreground"}`}>{num}+</button>
                       ))}
                     </div>
                     <div className="flex-1 bg-gray-50 p-1.5 rounded-2xl border border-gray-100 flex shadow-inner">
                       {countOptions.map(num => (
                         <button key={`mbath-${num}`} onClick={() => updateFilter("bathrooms", localFilters.bathrooms === num ? "" : num)} className={`flex-1 py-3 rounded-xl text-base font-bold transition-all ${localFilters.bathrooms === num ? "bg-primary text-white shadow-md scale-[1.02]" : "text-gray-500 hover:text-foreground"}`}>{num}+</button>
                       ))}
                     </div>
                  </div>
               </div>
               
               <div className="flex gap-6 pt-2">
                 <div className="relative flex-1">
                   <label className="block text-xs font-bold text-muted-foreground uppercase ltr:tracking-widest opacity-80 mb-3">{t('search.status.label')}</label>
                   <Select value={localFilters.status} onValueChange={(val) => updateFilter("status", val)}>
                     <SelectTrigger className="w-full px-5 py-6 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-inner text-base font-medium h-auto">
                       <SelectValue placeholder={t('search.status.label')} />
                     </SelectTrigger>
                     <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                       {statuses.map(t => (
                         <SelectItem key={t.value} value={t.value} className="py-3 font-medium text-base">
                           {t.label}
                         </SelectItem>
                       ))}
                     </SelectContent>
                   </Select>
                 </div>
                 <div className="relative flex-1">
                   <label className="block text-xs font-bold text-muted-foreground uppercase ltr:tracking-widest opacity-80 mb-3">{t('search.sortBy.label')}</label>
                   <Select value={localFilters.sortBy} onValueChange={(val) => updateFilter("sortBy", val)}>
                     <SelectTrigger className="w-full px-5 py-6 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-inner text-base font-medium h-auto">
                       <SelectValue placeholder={t('search.sortBy.label')} />
                     </SelectTrigger>
                     <SelectContent className="rounded-2xl border-border shadow-xl backdrop-blur-md bg-white/95">
                       <SelectItem value="newest" className="py-3 font-medium text-base">{t('search.sortBy.newest')}</SelectItem>
                       <SelectItem value="price-asc" className="py-3 font-medium text-base">{t('search.sortBy.priceAsc')}</SelectItem>
                       <SelectItem value="price-desc" className="py-3 font-medium text-base">{t('search.sortBy.priceDesc')}</SelectItem>
                     </SelectContent>
                   </Select>
                 </div>
               </div>
               <div className="h-6"></div> {/* Bottom Padding Spacer */}
             </div>
             
             {/* Footer Actions */}
             <div className="p-6 bg-white border-t border-gray-100 flex gap-4 sticky bottom-0 rounded-b-[2.5rem]">
               <button onClick={clearFilters} className="px-8 py-5 bg-gray-50 border border-gray-200 text-gray-700 font-bold rounded-2xl hover:bg-gray-100 flex-shrink-0 transition-colors">
                 {t('search.filters.reset')}
               </button>
               <button onClick={() => setIsMobileOpen(false)} className="flex-1 px-8 py-5 bg-primary text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(255,165,0,0.3)] hover:shadow-[0_15px_30px_rgba(255,165,0,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg">
                 <Search className="w-6 h-6" /> {t('search.filters.apply')}
               </button>
             </div>
             
           </div>
        </div>
      )}
    </>
  );
}
