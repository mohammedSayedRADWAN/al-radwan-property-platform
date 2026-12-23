import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  getCompoundDetails,
  Compound,
  Unit
} from "@/services/compoundService";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MapPin, Home, Layers, DollarSign, Info, Building, Calendar, Clock, Waves, ShieldCheck, Trees, MessageCircle, Phone, PlaySquare } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import ImageGallery from "@/components/ImageGallery";

const CompoundDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const [compound, setCompound] = useState<Compound | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      if (id) {
        const data = await getCompoundDetails(id);
        setCompound(data);
      }
      setLoading(false);
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return <div className="container mx-auto p-8"><Skeleton className="h-[400px] w-full mb-8" /><Skeleton className="h-40 w-full" /></div>;
  }

  if (!compound) {
    return <div className="container mx-auto p-8 text-center">{t('compound.notFound', 'Compound not found.')}</div>;
  }

  const sellerTypes = Array.from(new Set(compound.units?.map(u => u.seller_type) || []));

  const galleryImages = compound.images && compound.images.length > 0 ? compound.images : [
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=2000"
  ];

  const handleWhatsAppAction = (unit?: Unit) => {
    const phoneNumber = "201106033676"; // Generic sales number
    let message = `Hello, I am interested in ${compound.name}. Please send more details.`;
    
    if (unit) {
      message = `Hello, I am interested in the ${unit.type} with ${unit.area} sqm in ${compound.name}. Please send more details.`;
    }
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background pb-20 overflow-x-hidden">
      
      {/* 4. Enhanced Media Gallery (Hero) */}
      <div className="container mx-auto pt-6 px-4 md:px-6">
        <ImageGallery images={galleryImages} />
        
        {/* Title Block */}
        <div className="mt-8 mb-6">
          <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-1 px-4">
            {t('compound.startingFrom', 'Starting from')} {compound.starting_price?.toLocaleString()} EGP
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-2 font-display">{compound.name}</h1>
          <div className="flex items-center gap-2 text-lg text-muted-foreground">
            <MapPin className="w-5 h-5" />
            <span>{compound.location}</span>
          </div>
        </div>

        {/* 1. 'At a Glance' Summary Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-card/80 backdrop-blur-sm p-6 rounded-2xl border shadow-sm mb-12">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <Building className="w-4 h-4 text-primary"/> {t('compound.developer', 'Developer Name')}
            </span>
            <span className="font-bold text-lg">{compound.developer_name || t('compound.tba', 'TBA')}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-primary"/> {t('compound.delivery', 'Delivery Date')}
            </span>
            <span className="font-bold text-lg">{compound.delivery_date || t('compound.tba', 'TBA')}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-primary"/> {t('compound.startingPrice', 'Starting Price')}
            </span>
            <span className="font-bold text-lg">{compound.starting_price?.toLocaleString() || 'N/A'} EGP</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary"/> {t('compound.installments', 'Installment Years')}
            </span>
            <span className="font-bold text-lg">
              {compound.max_installment_years ? `${t('compound.upTo', 'Up to')} ${compound.max_installment_years} ${t('compound.years', 'Years')}` : t('compound.tba', 'TBA')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">

            {/* Detailed Description */}
            <Card className="border-none shadow-elevated bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Info className="w-6 h-6 text-primary" />
                  {t('compound.about', 'About the Compound')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-slate dark:prose-invert max-w-none text-lg leading-relaxed whitespace-pre-line text-muted-foreground">
                  {compound.description}
                </div>
              </CardContent>
            </Card>

            {/* 3. Amenities & Lifestyle Section */}
            <section className="space-y-6">
              <h2 className="text-3xl font-bold flex items-center gap-2">
                {t('compound.facilities', 'Facilities & Amenities')}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { icon: Waves, label: t('amenity.pool', 'Swimming Pools') },
                  { icon: ShieldCheck, label: t('amenity.security', '24/7 Security') },
                  { icon: Trees, label: t('amenity.parks', 'Green Parks') },
                ].map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border">
                    <amenity.icon className="w-6 h-6 text-primary" />
                    <span className="font-medium">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Interactive Units Inventory */}
            <section id="inventory" className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-3xl font-bold flex items-center gap-2">
                  <Layers className="w-8 h-8 text-primary" />
                  {t('compound.inventory', 'Units Inventory')}
                </h2>
              </div>

              {sellerTypes.length > 0 ? (
                <Tabs defaultValue={sellerTypes[0]} className="w-full">
                  <TabsList className="bg-muted/50 p-1 mb-6">
                    {sellerTypes.map(type => (
                      <TabsTrigger key={type} value={type} className="px-8 py-2 capitalize font-medium">
                        {type}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {sellerTypes.map(type => (
                    <TabsContent key={type} value={type}>
                      <Card className="overflow-hidden border-none shadow-card">
                        <Table>
                          <TableHeader className="bg-muted/30">
                            <TableRow>
                              <TableHead className="font-bold text-start ps-4">{t('compound.unitType', 'Unit Type')}</TableHead>
                              <TableHead className="font-bold text-start">{t('compound.area', 'Area (m²)')}</TableHead>
                              <TableHead className="font-bold text-start">{t('compound.price', 'Starting Price')}</TableHead>
                              <TableHead className="font-bold text-end pe-4">{t('compound.action', 'Action')}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {compound.units
                              .filter(u => u.seller_type === type)
                              .map((unit) => (
                                <TableRow key={unit.id} className="hover:bg-muted/20 transition-colors">
                                  <TableCell className="font-medium flex items-center gap-2 ps-4">
                                    <Home className="w-4 h-4 text-muted-foreground" />
                                    {unit.type}
                                  </TableCell>
                                  <TableCell className="text-start">{unit.area} m²</TableCell>
                                  <TableCell className="font-bold text-primary text-start">
                                    {unit.price.toLocaleString()} EGP
                                  </TableCell>
                                  <TableCell className="text-end pe-4">
                                    <button 
                                      onClick={() => handleWhatsAppAction(unit)}
                                      className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                                    >
                                      <MessageCircle className="w-4 h-4" /> 
                                      <span className="hidden sm:inline">{t('compound.requestDetails', 'Request Details')}</span>
                                      <span className="sm:hidden">{t('compound.request', 'Request')}</span>
                                    </button>
                                  </TableCell>
                                </TableRow>
                              ))}
                          </TableBody>
                        </Table>
                      </Card>
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <div className="p-8 text-center text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
                  {t('compound.noUnits', 'No units currently available.')}
                </div>
              )}
            </section>

            {/* Video Section */}
            {compound.video_urls && compound.video_urls.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-3xl font-bold flex items-center gap-2">
                  <PlaySquare className="w-8 h-8 text-primary" />
                  {t('compound.videoTour', 'Video Tour')}
                </h2>
                <div className="space-y-6">
                  {compound.video_urls.map((url, index) => (
                    <div key={index} className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg bg-black border border-border">
                      <iframe 
                        src={url.includes('embed/') ? url : (url.includes('v=') ? `https://www.youtube.com/embed/${url.split('v=')[1].split('&')[0]}` : url)} 
                        className="w-full h-full border-0" 
                        allowFullScreen 
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ Section */}
            {compound.faqs && compound.faqs.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-3xl font-bold flex items-center gap-2">
                  {t('compound.qa', 'Questions & Answers')}
                </h2>
                <Accordion type="single" collapsible className="w-full space-y-4">
                  {compound.faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4 bg-card/50">
                      <AccordionTrigger className="text-start font-semibold text-lg hover:no-underline text-start flex-row-reverse justify-end gap-4">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-md pb-4 text-start">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            )}
          </div>

          {/* 5. High-Conversion Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card className="border-border shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">{t('compound.interested', 'Interested in')} {compound.name}?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    {t('compound.contactDesc', 'Get the latest floor plans, payment systems, and exclusive offers.')}
                  </p>
                  
                  {/* WhatsApp Primary CTA */}
                  <button 
                    onClick={() => handleWhatsAppAction()}
                    className="w-full bg-[#25D366] text-white py-3 rounded-lg font-bold hover:bg-[#1DA851] transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t('compound.whatsappSales', 'WhatsApp Sales')}
                  </button>
                  
                  <button className="w-full border-2 border-primary text-primary py-3 rounded-lg font-bold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" />
                    {t('compound.requestCallback', 'Request Callback')}
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundDetails;
