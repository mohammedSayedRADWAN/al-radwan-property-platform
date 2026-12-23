import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "@/components/PropertyCard";
import CompoundCard from "@/components/CompoundCard";
import { useProperties } from "@/hooks/useProperties";
import { useCompounds } from "@/hooks/useCompounds";
import { Loader2 } from "lucide-react";
import SearchFilters, { FilterState } from "@/components/SearchFilters";
import { useTranslation } from "react-i18next";

export default function Listings() {
  const { data: properties, isLoading: propsLoading, error: propsError } = useProperties();
  const { data: compounds, isLoading: compoundsLoading, error: compoundsError } = useCompounds();
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialType = searchParams.get("type") || "all";
  
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: initialSearch,
    propertyType: initialType as any,
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
    bathrooms: "",
    saleType: "all",
    status: "all",
    sortBy: "newest",
  });

  // Also sync if params change while on the page
  useEffect(() => {
    const search = searchParams.get("search");
    if (search !== null) {
      setFilters(prev => ({ ...prev, searchTerm: search }));
    }
    const type = searchParams.get("type");
    if (type !== null) {
      setFilters(prev => ({ ...prev, propertyType: type as any }));
    }
  }, [searchParams]);

  const searchResults = useMemo(() => {
    let combinedResults: any[] = [];
    
    if (properties) {
      combinedResults = [
        ...combinedResults,
        ...properties
          .filter(p => !(p as any).is_deleted)
          .map(p => ({ ...p, resultType: 'property' }))
      ];
    }
    
    if (compounds) {
      combinedResults = [
        ...combinedResults,
        ...compounds.map(c => ({ ...c, resultType: 'compound' }))
      ];
    }

    const textQuery = (filters.searchTerm || "").toLowerCase().trim();
    
    return combinedResults.filter(item => {
      const matchesSearch = 
        !textQuery || 
        (item.title || item.name || "").toLowerCase().includes(textQuery) || 
        (item.location || "").toLowerCase().includes(textQuery);
      
      if (!matchesSearch) return false;

      if (filters.propertyType !== "all") {
        if (item.resultType === 'property' && item.property_type !== filters.propertyType) return false;
      }

      const itemPrice = Number(item.price || item.starting_price) || 0;
      if (filters.minPrice !== "" && itemPrice < Number(filters.minPrice)) return false;
      if (filters.maxPrice !== "" && itemPrice > Number(filters.maxPrice)) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return (Number(a.price || a.starting_price) || 0) - (Number(b.price || b.starting_price) || 0);
      if (filters.sortBy === 'price-desc') return (Number(b.price || b.starting_price) || 0) - (Number(a.price || a.starting_price) || 0);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [properties, compounds, filters]);

  const isLoading = propsLoading || compoundsLoading;
  const error = propsError || compoundsError;

  return (
    <div className="w-full bg-[#f8f9fa] font-sans pb-20">
      <div className="bg-muted/30 pt-8 pb-4 border-b border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-foreground text-center" style={{ fontFamily: "var(--font-display)" }}>
            {t('home.servicesSec.cta')}
          </h1>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            {t('home.servicesSec.desc')}
          </p>
        </div>
      </div>

      {/* Modern Sticky Filters */}
      <SearchFilters filters={filters} setFilters={setFilters} />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-0">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            {t('search.results')} <span className="text-primary bg-primary/10 px-3 py-1 rounded-full text-base md:text-lg">{searchResults.length}</span>
          </h2>
        </div>

        {error ? (
          <div className="text-center text-red-500 p-8 bg-red-50 rounded-xl border border-red-100">
            <p>Error loading properties. Please try again later.</p>
          </div>
        ) : isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground animate-pulse font-medium">Loading properties...</p>
          </div>
        ) : searchResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((item) => (
              item.resultType === 'compound' 
                ? <CompoundCard key={item.id} compound={item} />
                : <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl border border-border shadow-sm flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-3 text-gray-800">No matching results found</h3>
            <p className="text-muted-foreground mb-6 max-w-md">Try adjusting your filters to see more available properties.</p>
            <button 
              onClick={() => setFilters({
                searchTerm: "", propertyType: "all", minPrice: "", maxPrice: "", bedrooms: "", bathrooms: "", saleType: "all", status: "all", sortBy: "newest"
              })}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all shadow-md hover:shadow-lg font-bold"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
