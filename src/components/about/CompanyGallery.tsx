import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";
import { useTranslation } from "react-i18next";

const CompanyGallery = () => {
  const { t } = useTranslation();

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
      dept: t('about.gallery.mainOffice'),
      title: t('about.gallery.mainOfficeTitle', 'The Heart of Al-Radwan'),
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
      dept: t('about.gallery.salesDept'),
      title: t('about.gallery.salesDeptTitle', 'Dedicated Success Teams'),
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop",
      dept: t('about.gallery.meetingSuite'),
      title: t('about.gallery.meetingSuiteTitle', 'Client Consultation Space'),
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
      dept: t('about.gallery.legalTeam'),
      title: t('about.gallery.legalTeamTitle', 'Securing Your Future'),
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
      dept: t('about.gallery.customerSuccess'),
      title: t('about.gallery.customerSuccessTitle', 'After-Sales Excellence'),
      span: "md:col-span-1 md:row-span-1",
    },
  ];

  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
            {t('about.gallery.tag', 'Our Workspace')}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-primary/70" style={{ fontFamily: "var(--font-display)" }}>
            {t('about.gallery.title', 'Premium Interior & Departments')}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group cursor-pointer overflow-hidden rounded-3xl bg-gray-900 border border-white/5 ${image.span}`}
              onClick={() => setSelectedImage(image)}
            >
              <img 
                src={image.src} 
                alt={image.dept}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Glassmorphism Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary text-xs font-bold rounded-full mb-3">
                    {image.dept}
                  </span>
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </div>

              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white">
                  <Maximize2 size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-6xl w-full aspect-video overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black via-transparent to-transparent">
                <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2 block">
                  {selectedImage.dept}
                </span>
                <h3 className="text-white text-3xl font-bold">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CompanyGallery;
