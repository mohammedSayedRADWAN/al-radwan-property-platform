import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { toast } = useToast();
  const { t, i18n } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    serviceType: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: i18n.language === 'ar' ? "تم إرسال رسالتك بنجاح!" : "Message sent successfully!",
        description: i18n.language === 'ar' ? "سيتواصل معك أحد ممثلينا في أقرب وقت متاح." : "Our representative will contact you shortly.",
      });
      setFormData({ name: "", email: "", serviceType: "", phone: "", subject: "", message: "" });
    }, 1500);
  };

  const getWhatsAppUrl = () => {
    const whatsappNumber = "201106033676";
    let msg = `*New Contact Form Submission*\n\n`;
    msg += `*Name:* ${formData.name}\n`;
    msg += `*Email:* ${formData.email}\n`;
    msg += `*Phone:* ${formData.phone || 'Not provided'}\n`;
    msg += `*Service:* ${formData.serviceType || 'Not selected'}\n`;
    msg += `*Subject:* ${formData.subject || 'Not provided'}\n\n`;
    msg += `*Message:*\n${formData.message}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="w-full bg-background overflow-hidden relative">
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Office Contact" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center mt-20">
          <div className="inline-flex items-center gap-3 mb-6 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
            <Mail className="w-4 h-4 text-primary" />
            <span className="text-white font-bold text-sm tracking-widest uppercase">{t('navbar.contact')}</span>
          </div>
          <h1 className="text-white font-extrabold text-5xl md:text-7xl mb-6 shadow-sm" style={{ fontFamily: 'var(--font-display)' }}>
             {t('home.cta.title')}
          </h1>
          <p className="mt-4 text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            {t('contact.sub')}
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <div className="container mx-auto px-4 lg:-mt-20 relative z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            <div className="bg-white border border-border/50 p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors" />
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                <Mail size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground" style={{ fontFamily: 'var(--font-display)' }}>{t('contact.info.email')}</h3>
              <a href="mailto:info@realstate.com" className="text-muted-foreground hover:text-primary transition-colors block text-lg">
                info@realstate.com
              </a>
            </div>

            <div className="bg-white border border-border/50 p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors" />
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                <Phone size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground" style={{ fontFamily: 'var(--font-display)' }}>{t('contact.info.phone')}</h3>
              <a href="tel:+201106033676" className="text-muted-foreground hover:text-primary transition-colors block text-lg font-medium" dir="ltr">
                +20 11 0603 3676
              </a>
            </div>

            <div className="bg-white border border-border/50 p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors" />
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                <MapPin size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground" style={{ fontFamily: 'var(--font-display)' }}>{t('contact.info.address')}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {t('contact.info.locationText')}
              </p>
            </div>
            
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-border/50 p-8 md:p-14 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 relative overflow-hidden h-full">
              {/* Form Design Accents */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-primary/50 to-primary" />
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-primary/5 rounded-tl-full -z-10 blur-3xl pointer-events-none" />

              <div className="mb-10">
                 <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>{t('contact.header')}</h2>
                 <p className="text-muted-foreground text-lg">{t('home.cta.desc')}</p>
              </div>
              
              <form onSubmit={handleEmailSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-muted-foreground">{t('contact.form.name')} <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border-none bg-muted/60 focus:bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-foreground font-medium shadow-inner"
                      placeholder={t('contact.form.name')}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-muted-foreground">{t('contact.form.email')} <span className="text-red-500">*</span></label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border-none bg-muted/60 focus:bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-foreground font-medium shadow-inner"
                      placeholder="mail@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-muted-foreground">{t('contact.form.service')}</label>
                    <div className="relative">
                      <select 
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full px-5 py-4 rounded-xl border-none bg-muted/60 focus:bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-foreground font-medium shadow-inner appearance-none pr-10"
                      >
                        <option value="">-- {t('contact.form.service')} --</option>
                        <option value="Property Management">{t('services.propertyManagement')}</option>
                        <option value="Home Buying">{t('services.realEstateSelling')}</option>
                        <option value="Consulting Service">{t('services.consultingService')}</option>
                      </select>
                      <MapPin className="absolute right-4 rtl:left-4 rtl:right-auto top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-muted-foreground">{t('contact.form.phone')}</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-5 py-4 rounded-xl border-none bg-muted/60 focus:bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-foreground font-medium shadow-inner"
                      placeholder={t('contact.form.phone')}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-muted-foreground">{t('contact.form.subject')}</label>
                  <input 
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border-none bg-muted/60 focus:bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-foreground font-medium shadow-inner"
                    placeholder={t('contact.form.subject')}
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-muted-foreground">{t('contact.form.message')} <span className="text-red-500">*</span></label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-5 py-4 rounded-xl border-none bg-muted/60 focus:bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-foreground font-medium shadow-inner resize-none"
                    placeholder={t('contact.form.message')}
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-5 pt-4">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="flex-1 bg-foreground text-background py-4 px-8 rounded-full font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-primary flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <span className="w-6 h-6 border-2 border-background/30 border-t-background rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <Send size={20} />
                        {t('contact.form.submit')}
                      </>
                    )}
                  </button>
                  
                  <a 
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!formData.name || !formData.email || !formData.message) {
                        e.preventDefault();
                        toast({
                          title: t('contact.form.submit'),
                          description: i18n.language === 'ar' ? "يرجى تعبئة الحقول المطلوبة." : "Please fill in all required fields.",
                          variant: "destructive",
                        });
                      }
                    }}
                    className="flex-1 bg-[#25D366] hover:bg-[#1ebd5a] text-white py-4 px-8 rounded-full font-bold transition-all shadow-xl hover:shadow-[#25D366]/40 hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3"
                  >
                    <div className="w-5 h-5 flex items-center justify-center" dangerouslySetInnerHTML={{__html: '<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>\n                    </svg>'}} />
                    {t('contact.form.whatsapp')}
                  </a>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
      
      {/* 3. Immersive Map Section */}
      <div className="h-[500px] w-full relative z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d3956.245714629259!2d31.2912!3d29.9607!3m2!1i1024!2i768!4f13.1!2m1!1zQjEtNSBSZWhhbm5hIFJlc2lkZW5jZSwg2LLZh9ix2KfYoSDYp9mE2YXYudin2K_ZitiMINmF2LnYp9iv2Yog2KfZhNiz2LHYp9mK2KfYqiDYp9mE2LrYsdio2YrYqdiMINmC2LPZhSDYt9ix2KnYjCDZhdit2KfZgdi42Kkg2KfZhNmC2KfZh9ix2KnigKwgNDA2MzE2MdiMINmF2LXYseKArQ!5e1!3m2!1sar!2seg!4v1767471457422!5m2!1sar!2seg"
            width="100%" 
            height="100%" 
            frameBorder="0" 
            allowFullScreen={false} 
            tabIndex={0}
            className="w-full h-full grayscale hover:grayscale-0 contrast-125 hover:contrast-100 transition-all duration-[1500ms]"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
