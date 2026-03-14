export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "ID.A libre | Desarrollo Web con Conciencia",
  description: "Agencia de desarrollo web transparente. Creamos sitios que funcionan, con tecnología adecuada y sin falsas promesas. Consultoría gratuita + 15% de descuento.",
  language: "es",
};

export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  brandName: "ID.A libre",
  decodeText: "¿TE SIENTES ENGAÑADO?",
  decodeChars: "<>/?!@#$%^&*()_+-=[]{}|;:,.abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  subtitle: "PAGASTE POR UN SITIO WEB, PERO NO RESULTO COMO ESPERABAS... ENTONCES ALGO NO SE HABLO",
  ctaPrimary: "DESCUBRE LA VERDAD",
  ctaPrimaryTarget: "story",
  ctaSecondary: "VER PROYECTOS",
  ctaSecondaryTarget: "gallery",
  cornerLabel: "DESARROLLO CON CONSCIENCIA",
  cornerDetail: "Desde $3,500 MXN hasta soluciones enterprise",
  navItems: [
    { label: "Historia", sectionId: "story", icon: "disc" },
    { label: "Tecnologías", sectionId: "albums", icon: "play" },
    { label: "Proyectos", sectionId: "gallery", icon: "calendar" },
    { label: "Oferta", sectionId: "promo", icon: "music" },
  ],
};

export interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

export const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    { id: 1, title: "WORDPRESS", subtitle: "CMS POPULAR", image: "/cube-1.jpg" },
    { id: 2, title: "ASTRO + SVELTE", subtitle: "FULL STACK", image: "/cube-2.jpg" },
    { id: 3, title: "PHP - LARAVEL", subtitle: "ROBUSTO", image: "/cube-3.jpg" },
    { id: 4, title: "PYTHON", subtitle: "DATA & IA", image: "/cube-4.jpg" },
    { id: 5, title: "JAVASCRIPT", subtitle: "VANILLA JS", image: "/cube-5.jpg" },
    { id: 6, title: "NODE - DENO", subtitle: "BACKEND", image: "/cube-6.jpg" },
    { id: 7, title: "DOCKER - SERVERLESS", subtitle: "CONTAINER", image: "/cube-7.jpg" },
    { id: 8, title: "ANALYTICS + REDES", subtitle: "MARKETING", image: "/cube-8.jpg" },
  ],
  cubeTextures: [
    "/cube-1.jpg", "/cube-2.jpg", "/cube-3.jpg", "/cube-4.jpg",
    "/cube-5.jpg", "/cube-6.jpg", "/cube-7.jpg", "/cube-8.jpg",
  ],
  scrollHint: "Gira el octágono para explorar nuestras tecnologías",
};

export interface ParallaxImage {
  id: number;
  src: string;
  alt: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  date: string;
}

export interface ParallaxGalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  parallaxImagesTop: ParallaxImage[];
  parallaxImagesBottom: ParallaxImage[];
  galleryImages: GalleryImage[];
}

export const parallaxGalleryConfig: ParallaxGalleryConfig = {
  sectionLabel: "NUESTRO TRABAJO",
  sectionTitle: "PROYECTOS QUE HABLAN POR SÍ SOLOS",
  galleryLabel: "PORTAFOLIO",
  galleryTitle: "CADA PROYETO ES UNA HISTORIA DE ÉXITO",
  marqueeTexts: [
    "DESARROLLO WEB •", "SEO & SEM •", "PWA •", "ANALYTICS •",
    "CRM PERSONALIZADO •", "PAYLOADCMS •", "MULTILENGUAJE •", "DISEÑO UX/UI •",
  ],
  endCtaText: "¿QUIERES VER MÁS? CONTÁCTANOS",
  parallaxImagesTop: [
    { id: 1, src: "/project-1.jpg", alt: "E-commerce Cyberpunk" },
    { id: 2, src: "/project-2.jpg", alt: "Dashboard Corporativo" },
    { id: 3, src: "/project-3.jpg", alt: "Portfolio Creativo" },
    { id: 4, src: "/project-1.jpg", alt: "E-commerce Cyberpunk" },
    { id: 5, src: "/project-2.jpg", alt: "Dashboard Corporativo" },
    { id: 6, src: "/project-3.jpg", alt: "Portfolio Creativo" },
  ],
  parallaxImagesBottom: [
    { id: 1, src: "/project-4.jpg", alt: "SaaS Platform" },
    { id: 2, src: "/project-5.jpg", alt: "Restaurant Website" },
    { id: 3, src: "/project-6.jpg", alt: "Real Estate Platform" },
    { id: 4, src: "/project-4.jpg", alt: "SaaS Platform" },
    { id: 5, src: "/project-5.jpg", alt: "Restaurant Website" },
    { id: 6, src: "/project-6.jpg", alt: "Real Estate Platform" },
  ],
  galleryImages: [
    { id: 1, src: "/project-1.jpg", title: "CYBER-MART", date: "E-COMMERCE" },
    { id: 2, src: "/project-2.jpg", title: "CYBERNETICS", date: "DASHBOARD" },
    { id: 3, src: "/project-3.jpg", title: "NEO CREATIVE", date: "PORTFOLIO" },
    { id: 4, src: "/project-4.jpg", title: "CYBERNET", date: "SAAS PLATFORM" },
    { id: 5, src: "/project-5.jpg", title: "NEON BISTRO", date: "RESTAURANT" },
    { id: 6, src: "/project-6.jpg", title: "NEO-REALTY", date: "REAL ESTATE" },
  ],
};

export interface TourDate {
  id: number;
  date: string;
  time: string;
  city: string;
  venue: string;
  status: "on-sale" | "sold-out" | "coming-soon";
  image: string;
}

export interface TourStatusLabels {
  onSale: string;
  soldOut: string;
  comingSoon: string;
  default: string;
}

export interface TourScheduleConfig {
  sectionLabel: string;
  sectionTitle: string;
  vinylImage: string;
  buyButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: TourStatusLabels;
  tourDates: TourDate[];
}

export const tourScheduleConfig: TourScheduleConfig = {
  sectionLabel: "NUESTRA METODOLOGÍA",
  sectionTitle: "TRANSPARENCIA EN CADA PASO",
  vinylImage: "/vinyl-disc.png",
  buyButtonText: "MÁS INFO",
  detailsButtonText: "DETALLES",
  bottomNote: "¿LISTO PARA TRANSFORMAR TU PRESENCIA DIGITAL?",
  bottomCtaText: "VER OFERTA ESPECIAL",
  statusLabels: {
    onSale: "DISPONIBLE",
    soldOut: "ALTA DEMANDA",
    comingSoon: "PRÓXIMAMENTE",
    default: "CONSULTAR",
  },
  tourDates: [
    { id: 1, date: "01. DIAGNÓSTICO", time: "GRATIS", city: "AUDITORÍA", venue: "Analizamos tu sitio actual o tus necesidades desde cero. Sin compromiso.", status: "on-sale", image: "/cube-1.jpg" },
    { id: 2, date: "02. ESTRATEGIA", time: "1-2 HRS", city: "CONSULTORÍA", venue: "Te explicamos qué tecnología se adapta a tus objetivos reales.", status: "on-sale", image: "/cube-2.jpg" },
    { id: 3, date: "03. DESARROLLO", time: "ADAPTABLE", city: "STACK TECNOLÓGICO", venue: "WordPress, Laravel, Astro, Svelte, Next.js o desarrollo a medida.", status: "on-sale", image: "/cube-3.jpg" },
    { id: 4, date: "04. OPTIMIZACIÓN", time: "INCLUIDO", city: "SEO + PWA", venue: "Posicionamiento, velocidad, Progressive Web App y Analytics.", status: "on-sale", image: "/cube-4.jpg" },
  ],
};

export interface FooterImage {
  id: number;
  src: string;
}

export interface SocialLink {
  icon: "instagram" | "twitter" | "youtube" | "music";
  label: string;
  href: string;
}

export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  artistLabel: string;
  artistName: string;
  artistSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phoneLink: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  promoTarget: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: FooterImage[];
}

export const footerConfig: FooterConfig = {
  portraitImage: "/footer-portrait.jpg",
  portraitAlt: "ID.A libre - Desarrollo Web con Conciencia",
  heroTitle: "DESARROLLO CON CONCIENCIA",
  heroSubtitle: "Porque un sitio web no es solo código, es tu herramienta en el mundo digital",
  artistLabel: "AGENCIA",
  artistName: "ID.A libre",
  artistSubtitle: "Desarrollo Web Funcional",
  brandName: "ID.A libre",
  brandDescription: "Somos una agencia que cree en la información. Te explicamos cada decisión técnica para que entiendas qué estás pagando y qué resultados esperar. Desde proyectos económicos hasta soluciones enterprise.",
  quickLinksTitle: "SERVICIOS",
  quickLinks: ["Sitios Web Económicos", "Desarrollo a Medida", "E-commerce", "CRM Personalizado", "SEO & SEM", "PWA & Analytics", "Redes sociales", "Multilenguaje i18n"],
  contactTitle: "CONTACTO",
  emailLabel: "Email",
  email: "hola@idalibre.com",
  phoneLabel: "WhatsApp",
  phoneLink: "https://wa.me/+5215576061165?text=Hola%20quiero%20la%20asesoria%20gratuita",
  phone: "+52 1 (55) 7606 1165",
  addressLabel: "Ubicación",
  address: "México / Remoto Worldwide",
  newsletterTitle: "OFERTA ESPECIAL",
  newsletterDescription: "Consultoría GRATIS de 1-2 horas + 15% de descuento.",
  newsletterButtonText: "VER OFERTA",
  subscribeAlertMessage: "¡Revisa nuestra sección de ofertas!",
  promoTarget: "promo",
  copyrightText: "© 2026 ID.A libre. Todos los derechos reservados.",
  bottomLinks: ["Política de Privacidad", "Términos de Servicio"],
  socialLinks: [
    { icon: "instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "twitter", label: "Twitter", href: "https://twitter.com" },
    { icon: "youtube", label: "YouTube", href: "https://youtube.com" },
    { icon: "music", label: "LinkedIn", href: "https://linkedin.com" },
  ],
  galleryImages: [
    { id: 1, src: "/cube-1.jpg" },
    { id: 2, src: "/cube-2.jpg" },
    { id: 3, src: "/cube-3.jpg" },
    { id: 4, src: "/cube-4.jpg" },
  ],
};
