import { useState } from "react";
import { useProperties } from "@/hooks/useProperties";
import PropertyForm from "@/components/PropertyForm";
import type { Tables } from "@/integrations/supabase/types";
import { Pencil, Trash2, Plus, Loader2, Image, Languages } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { useTranslation } from "react-i18next";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Property = Tables<"properties">;

const Admin = () => {
  const { t, i18n } = useTranslation();
  const { data: properties, isLoading, addProperty, updateProperty, deleteProperty } = useProperties();
  const [editing, setEditing] = useState<Property | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<Property | null>(null);
  const [selectedProperties, setSelectedProperties] = useState<string[]>([]);
  const [bulkDeleteConfirmOpen, setBulkDeleteConfirmOpen] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    localStorage.setItem('i18nextLng', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const toggleSelection = (id: string) => {
    setSelectedProperties(prev => 
      prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = async () => {
    try {
      const deletionPromises = selectedProperties.map(id => deleteProperty.mutateAsync(id));
      await Promise.all(deletionPromises);
      toast.success(t('admin.successDelete') + ` (${selectedProperties.length})`);
      setSelectedProperties([]);
      setBulkDeleteConfirmOpen(false);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleAdd = async (data: {
    title: string;
    price: number;
    location: string;
    full_description: string;
    property_type: string | null;
    sale_type: string;
    status: string;
    area_sqm: number | null;
    bedrooms: number | null;
    bathrooms: number | null;
    amenities: string[];
    images: string[];
    ref_number: string | null;
    developer_name: string | null;
    video_urls: string[];
    payment_method: string | null;
    down_payment: number | null;
    installments_years: number | null;
  }) => {
    try {
      await addProperty.mutateAsync(data as any);
      toast.success(t('admin.successAdd'));
      setShowForm(false);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleUpdate = async (data: {
    title: string;
    price: number;
    location: string;
    full_description: string;
    property_type: string | null;
    sale_type: string;
    status: string;
    area_sqm: number | null;
    bedrooms: number | null;
    bathrooms: number | null;
    amenities: string[];
    images: string[];
    ref_number: string | null;
    developer_name: string | null;
    video_urls: string[];
    payment_method: string | null;
    down_payment: number | null;
    installments_years: number | null;
  }) => {
    if (!editing) return;
    try {
      await updateProperty.mutateAsync({ id: editing.id, ...data } as any);
      toast.success(t('admin.successUpdate'));
      setEditing(null);
      setShowForm(false);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const confirmDelete = async (id: string) => {
    try {
      await deleteProperty.mutateAsync(id);
      toast.success(t('admin.successDelete'));
      setPropertyToDelete(null);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleStatusToggle = async (property: Property, newStatus: string) => {
    try {
      await updateProperty.mutateAsync({ id: property.id, status: newStatus } as any);
      toast.success(t('admin.statusChanged', { status: newStatus === 'available' ? t('search.status.available') : t('search.status.sold') }));
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "reserved":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "sold":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const translateStatus = (status: string) => {
    switch (status) {
      case "available": return t('search.status.available');
      case "reserved": return t('search.status.reserved');
      case "sold": return t('search.status.sold');
      default: return status;
    }
  };

  return (
    <div className="w-full bg-muted/20 min-h-screen pb-12" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Cinematic Header */}
      <div className="bg-primary/5 border-b border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-16 relative z-10 w-full">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-display)" }}>
                {t('admin.panel')}
              </h1>
              <p className="text-muted-foreground max-w-xl">Manage your premium real estate portfolio, configure listings, and track leads centrally.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="px-4 py-3.5 bg-white border border-gray-200 text-foreground font-bold rounded-2xl hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2"
                title="Toggle Language"
              >
                <Languages className="w-5 h-5" />
                <span className="hidden sm:inline-block">
                  {i18n.language === 'ar' ? 'English' : 'العربية'}
                </span>
              </button>

              {!showForm && (
                <button
                  onClick={async () => {
                    const seedData = [
                      {
                        title: "District 5 - Luxury Apartment by Marakez",
                        price: 9200000,
                        location: "New Cairo, District 5",
                        full_description: "A premium 3-bedroom apartment in the highly sought-after District 5 by Marakez. This unit features a spacious reception, smart layout, and is steps away from the Mall of Katameya. Perfect for families seeking luxury and convenience.",
                        property_type: "apartment",
                        sale_type: "primary",
                        status: "available",
                        area_sqm: 185,
                        bedrooms: 3,
                        bathrooms: 3,
                        images: [
                          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        ],
                        video_urls: ["https://www.youtube.com/watch?v=y9j-BL5ocW8"],
                        amenities: ["Security", "Club House", "Gym", "Parking", "Elevator"],
                        developer_name: "Marakez",
                        ref_number: "M-D5-103",
                        payment_method: "both"
                      },
                      {
                        title: "Villette - Standalone Villa by SODIC",
                        price: 32000000,
                        location: "Fifth Settlement, Villette",
                        full_description: "Signature standalone villa in Villette by SODIC. Exceptional contemporary design with massive windows, double-height ceilings, and a private garden. This is the pinnacle of luxury living in the Fifth Settlement.",
                        property_type: "villa",
                        sale_type: "resale",
                        status: "available",
                        area_sqm: 420,
                        bedrooms: 5,
                        bathrooms: 5,
                        images: [
                          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                          "https://images.unsplash.com/photo-1600607687920-4e2a09cf15b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        ],
                        video_urls: ["https://www.youtube.com/watch?v=1La4QzGeaaQ"],
                        amenities: ["Private Pool", "Garden", "Garage", "Smart Home", "Maid Room"],
                        developer_name: "SODIC",
                        ref_number: "S-VILL-99",
                        payment_method: "cash"
                      },
                      {
                        title: "Mountain View iCity - Sky Loft",
                        price: 7400000,
                        location: "New Cairo, iCity",
                        full_description: "Unique Sky Loft in Mountain View iCity. Enjoy a private roof terrace and amazing community views. Integrated smart city features and walking distance to the Central Park.",
                        property_type: "apartment",
                        sale_type: "primary",
                        status: "available",
                        area_sqm: 165,
                        bedrooms: 2,
                        bathrooms: 2,
                        images: [
                          "https://images.unsplash.com/photo-1545042745-f0932add2389?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        ],
                        video_urls: ["https://www.youtube.com/watch?v=dQw4w9WgXcQ"],
                        amenities: ["Roof Terrace", "Greenery", "Jogging Track", "Lakes"],
                        developer_name: "Mountain View",
                        payment_method: "installments",
                        down_payment: 740000,
                        installments_years: 9
                      },
                      {
                        title: "Mivida - Premium Townhouse by EMAAR",
                        price: 18500000,
                        location: "Fifth Settlement, Mivida",
                        full_description: "Exquisite townhouse in Mivida by Emaar Misr. Santa Barbara inspired architecture with lush landscaping. Fully finished with high-end materials. Community features international schools and health centers.",
                        property_type: "villa",
                        sale_type: "resale",
                        status: "available",
                        area_sqm: 285,
                        bedrooms: 4,
                        bathrooms: 4,
                        images: [
                          "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        ],
                        video_urls: ["https://www.youtube.com/watch?v=kCQvB6e1uF8"],
                        amenities: ["Lush Landscaping", "Mall", "School", "Sports Club"],
                        developer_name: "EMAAR",
                        ref_number: "E-MIV-44",
                        payment_method: "both"
                      },
                      {
                        title: "Palm Hills New Cairo - Luxury Penthouse",
                        price: 11200000,
                        location: "New Cairo, Palm Hills",
                        full_description: "Spectacular penthouse in Palm Hills New Cairo. Features a large terrace perfect for entertaining, with breathtaking views. Modern design with floor-to-ceiling glass.",
                        property_type: "apartment",
                        sale_type: "primary",
                        status: "available",
                        area_sqm: 245,
                        bedrooms: 4,
                        bathrooms: 3,
                        images: [
                          "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        ],
                        video_urls: ["https://www.youtube.com/watch?v=kCQvB6e1uF8"],
                        amenities: ["Large Terrace", "Clubhouse", "Security", "Golf Course"],
                        developer_name: "Palm Hills",
                        payment_method: "both",
                        down_payment: 1120000,
                        installments_years: 8
                      }
                    ];
                    
                    const loadingToast = toast.loading("Adding 5 premium properties...");
                    try {
                      for (const item of seedData) {
                        await addProperty.mutateAsync(item as any);
                      }
                      toast.dismiss(loadingToast);
                      toast.success("Successfully added 5 premium real-life properties!");
                    } catch (e: any) {
                      toast.dismiss(loadingToast);
                      toast.error("Failed to add properties: " + e.message);
                    }
                  }}
                  className="px-6 py-3.5 bg-background border border-gray-200 text-foreground font-bold rounded-2xl hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2"
                >
                  Seed 5 Premium Cards
                </button>
              )}
              {!showForm && (
                <button
                  onClick={() => {
                    setEditing(null);
                    setShowForm(true);
                  }}
                  className="px-8 py-3.5 bg-foreground text-background font-bold rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all flex items-center gap-2"
                >
                  <Plus className="w-5 h-5 me-2" /> {t('admin.addBtn')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full -mt-6">
        {/* Form Overlay Area */}
        {showForm && (
          <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/60 relative animate-in fade-in slide-in-from-bottom-4">
            <h2
              className="text-2xl font-bold mb-6 text-foreground border-b border-gray-100 pb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {editing ? t('admin.editTitle') : t('admin.addTitle')}
            </h2>
            <PropertyForm
              initial={editing}
              onSubmit={editing ? handleUpdate : handleAdd}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
              loading={addProperty.isPending || updateProperty.isPending}
            />
          </div>
        )}

        {/* Properties Dynamic Grid */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-6">
            {properties?.length === 0 && (
              <div className="text-center py-24 bg-white rounded-[2.5rem] shadow-sm border border-gray-100">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Image className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-lg text-muted-foreground font-medium">
                  {t('admin.noProperties')}
                </p>
                <button onClick={() => setShowForm(true)} className="mt-4 text-primary font-bold hover:underline">Add your first property</button>
              </div>
            )}
            
            {selectedProperties.length > 0 && (
              <div className="bg-foreground text-background rounded-[1.5rem] px-6 py-4 flex flex-row items-center justify-between shadow-2xl sticky top-24 z-30 animate-in fade-in slide-in-from-top-4 border border-border">
                <span className="font-bold text-lg">{selectedProperties.length} items selected</span>
                <div className="flex items-center gap-4">
                  <button onClick={() => setSelectedProperties([])} className="text-background/80 hover:text-white font-bold transition-colors">Reset</button>
                  <button onClick={() => setBulkDeleteConfirmOpen(true)} className="bg-red-500 hover:bg-red-600 px-5 py-2.5 rounded-xl text-white font-bold flex items-center gap-2 shadow-lg transition-all hover:scale-105">
                    <Trash2 className="w-4 h-4" /> Delete Selected
                  </button>
                </div>
              </div>
            )}
            
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_5px_20px_rgba(0,0,0,0.02)] overflow-hidden">
              <Table>
                <TableHeader className="bg-gray-50/50">
                  <TableRow className="border-b border-gray-100">
                    <TableHead className="w-12 ps-6 py-4">
                    </TableHead>
                    <TableHead className="font-bold text-gray-500 uppercase tracking-wider text-xs">Property</TableHead>
                    <TableHead className="font-bold text-gray-500 uppercase tracking-wider text-xs">Price</TableHead>
                    <TableHead className="font-bold text-gray-500 uppercase tracking-wider text-xs">Status</TableHead>
                    <TableHead className="font-bold text-gray-500 uppercase tracking-wider text-xs text-end pe-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {properties?.map((p) => {
                    const title = i18n.language === 'ar' 
                      ? ((p as any).title_ar || (p as any).title_en || p.title)
                      : ((p as any).title_en || (p as any).title_ar || p.title);
                    const location = i18n.language === 'ar'
                      ? ((p as any).location_ar || (p as any).location_en || p.location)
                      : ((p as any).location_en || (p as any).location_ar || p.location);
                      
                    return (
                      <TableRow key={p.id} className={`group hover:bg-gray-50/50 transition-colors border-b border-gray-50 ${selectedProperties.includes(p.id) ? 'bg-primary/5' : ''}`}>
                        <TableCell className="ps-6 align-middle">
                          <Checkbox 
                            checked={selectedProperties.includes(p.id)} 
                            onCheckedChange={() => toggleSelection(p.id)} 
                            className="w-5 h-5 rounded border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary"
                          />
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 relative shadow-sm">
                              {p.images && p.images.length > 0 ? (
                                <img
                                  src={p.images[0]}
                                  alt={title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Image className="w-6 h-6 text-muted-foreground opacity-30" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h3 className="font-bold text-sm text-foreground truncate max-w-[200px] md:max-w-[300px]">
                                  {title}
                                </h3>
                                {(p as any).ref_number && (
                                  <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-bold uppercase tracking-wider hidden sm:inline-block">
                                    {(p as any).ref_number}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-1 truncate max-w-[200px] md:max-w-[300px]">
                                {location}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="align-middle">
                          <div className="font-bold text-sm whitespace-nowrap">
                            {p.price.toLocaleString()} <span className="text-xs text-primary">{t('propertyCard.priceSuffix')}</span>
                          </div>
                        </TableCell>
                        <TableCell className="align-middle">
                          <div className="flex items-center gap-3">
                            <Switch
                              checked={p.status === "available"}
                              onCheckedChange={(checked) =>
                                handleStatusToggle(p, checked ? "available" : "sold")
                              }
                              className="data-[state=checked]:bg-green-500 scale-90"
                            />
                            <span className={`text-[10px] font-bold px-2 py-1 rounded-md shadow-sm hidden sm:inline-block ${getStatusBadge(p.status || "available")}`}>
                              {translateStatus(p.status || "available")}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-end pe-6 align-middle">
                          <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => {
                                setEditing(p);
                                setShowForm(true);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="w-9 h-9 flex items-center justify-center bg-white border border-gray-200 text-foreground rounded-lg hover:bg-gray-50 hover:text-primary transition-colors shadow-sm"
                              title={t('admin.editBtn')}
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setPropertyToDelete(p)}
                              className="w-9 h-9 flex items-center justify-center bg-red-50 border border-red-100 text-red-600 rounded-lg hover:bg-red-500 hover:text-white transition-colors shadow-sm"
                              title={t('admin.deleteBtn')}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </div>
      
      <AlertDialog open={!!propertyToDelete} onOpenChange={(open) => !open && setPropertyToDelete(null)}>
        <AlertDialogContent className="rounded-[2rem] border-border shadow-2xl p-0 overflow-hidden sm:max-w-md bg-white">
          <div className="p-8 pb-6">
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-6 shadow-inner">
              <Trash2 className="w-7 h-7 text-red-600" />
            </div>
            <AlertDialogHeader className="text-start space-y-3">
              <AlertDialogTitle className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                {t('admin.deleteConfirm')}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-base text-muted-foreground leading-relaxed">
                Are you absolutely sure you want to remove <span className="font-bold text-foreground">"{propertyToDelete?.title}"</span>? This action cannot be undone and will permanently delete this property from the system.
              </AlertDialogDescription>
            </AlertDialogHeader>
          </div>
          <AlertDialogFooter className="bg-gray-50/80 px-8 py-5 border-t border-gray-100 flex-row gap-3 sm:space-x-0 items-center justify-end">
            <AlertDialogCancel className="mt-0 rounded-xl font-bold px-6 py-5 border-gray-200 hover:bg-gray-100 text-base shadow-sm">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
               onClick={(e) => {
                  e.preventDefault();
                  if (propertyToDelete) confirmDelete(propertyToDelete.id);
               }}
               className="bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-[0_10px_20px_rgba(220,38,38,0.2)] hover:shadow-[0_15px_30px_rgba(220,38,38,0.3)] hover:-translate-y-0.5 font-bold px-6 py-5 transition-all text-base border-none m-0"
            >
              Yes, Delete It
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk Delete Dialog */}
      <AlertDialog open={bulkDeleteConfirmOpen} onOpenChange={setBulkDeleteConfirmOpen}>
        <AlertDialogContent className="rounded-[2rem] border-border shadow-2xl p-0 overflow-hidden sm:max-w-md bg-white">
          <div className="p-8 pb-6">
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-6 shadow-inner">
              <Trash2 className="w-7 h-7 text-red-600" />
            </div>
            <AlertDialogHeader className="text-start space-y-3">
              <AlertDialogTitle className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                Delete {selectedProperties.length} Properties
              </AlertDialogTitle>
              <AlertDialogDescription className="text-base text-muted-foreground leading-relaxed">
                Are you absolutely sure you want to remove these <span className="font-bold text-foreground">{selectedProperties.length}</span> selected properties? This action cannot be undone and will permanently delete them from the system.
              </AlertDialogDescription>
            </AlertDialogHeader>
          </div>
          <AlertDialogFooter className="bg-gray-50/80 px-8 py-5 border-t border-gray-100 flex-row gap-3 sm:space-x-0 items-center justify-end">
            <AlertDialogCancel className="mt-0 rounded-xl font-bold px-6 py-5 border-gray-200 hover:bg-gray-100 text-base shadow-sm">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
               onClick={(e) => {
                  e.preventDefault();
                  handleBulkDelete();
               }}
               className="bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-[0_10px_20px_rgba(220,38,38,0.2)] hover:shadow-[0_15px_30px_rgba(220,38,38,0.3)] hover:-translate-y-0.5 font-bold px-6 py-5 transition-all text-base border-none m-0"
            >
              Yes, Delete {selectedProperties.length} Items
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Admin;
