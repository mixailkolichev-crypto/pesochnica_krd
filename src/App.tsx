import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  IconHome,
  IconInfoCircle,
  IconPhoto,
  IconMessageStar,
  IconCalendarEvent,
  IconSun,
  IconMoon,
  IconClock,
  IconUsers,
  IconBrandXbox,
  IconCoffee,
  IconDice5,
  IconDeviceLaptop,
  IconMapPin,
  IconPhone,
  IconCheck,
  IconStarFilled,
  IconBuilding,
  IconAlertCircle,
  IconChevronRight,
  IconBrandTelegram,
  IconBrandVk,
  IconShare
} from "@tabler/icons-react";

import { FloatingDock } from "@/src/components/ui/floating-dock";
import { CardContainer, CardBody, CardItem } from "@/src/components/ui/3d-card";
import { AnimatedTestimonials } from "@/src/components/ui/animated-testimonials";

// Unsplash high quality placeholder images for the zones
const ZONE_IMAGES = {
  boardGames: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&q=80&w=800",
  consoles: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800",
  coworking: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
  birthdays: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800"
};

// Reviews data populated from user request
const REVIEWS_DATA = [
  {
    name: "Виктория И.",
    designation: "Постоянный гость • Любитель настолок",
    quote: "Замечательное место, постоянно с друзьями собираемся здесь! Богатый выбор настолок, чая, кофе и печенья, есть санузел, кондиционеры работают отлично в кубанскую жару. Идеально для долгих посиделок!",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Максим Коршак",
    designation: "Геймер & IT-специалист",
    quote: "Очень уютно, есть 2 плойки (PlayStation), 2 Xbox... огромная территория, поделенная на зоны. Здорово, что можно прийти со своей едой, заказать пиццу прямо сюда и зависнуть на весь вечер. Персонал отзывчивый и всегда поможет настроить игры.",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Светлана Омелаева",
    designation: "Дизайнер • Ценитель атмосферы",
    quote: "Безумно уютная атмосфера! Для меня 'Песочница' стала вторым домом, где можно и поработать в тишине, и круто провести время с друзьями. Единственное — всегда проверяйте часы работы, так как в праздники расписание может немного меняться, но ребята оперативно предупреждают в соцсетях.",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Maria Pistunova",
    designation: "Удаленный веб-разработчик",
    quote: "Приехала в Краснодар — не работал мобильный интернет. 'Песочница' оказалась одним из немногих мест, работающих в режиме коворкинга с быстрым стабильным Wi-Fi и уединенной тихой зоной. Буквально спасли мой рабочий день! Очень рекомендую фрилансерам.",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Герман Третьяков",
    designation: "Студент КубГУ",
    quote: "Стоимость входа супер приятная (всего 500 рублей), можно находиться по времени сколько хочется по тарифу 'Безлимит'. Чай, кофе и горы вкусного печенья уже входят в стоимость. Это лучшее предложение в Краснодаре для большой компании студентов!",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Вадим К.",
    designation: "Организатор клубов 'Мафия'",
    quote: "Арендовал отдельный зал поиграть с коллегами в мафию. Зал идеально чистый, есть мощный кондиционер и всё необходимое оборудование. Атмосфера очень располагает к психологическим играм. Огромное спасибо администраторам за теплый прием!",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  }
];

// Anti-cafe zones data
const ZONES = [
  {
    id: "boardgames",
    title: "Зона настольных игр",
    description: "Более 150 популярных настольных игр: от вечной классики до современных хардкорных стратегий. Поможем разобраться в правилах!",
    image: ZONE_IMAGES.boardGames,
    badge: "150+ игр",
    tagline: "Соберитесь с друзьями"
  },
  {
    id: "consoles",
    title: "Консоли & Игры",
    description: "Два больших экрана с PlayStation и два с Xbox, включая современные датчики движения. Уютные диваны и актуальные релизы.",
    image: ZONE_IMAGES.consoles,
    badge: "PS & Xbox",
    tagline: "Погрузитесь в гейминг"
  },
  {
    id: "coworking",
    title: "Коворкинг & Тишина",
    description: "Отдельная тихая зона с удобными розетками у каждого стола, скоростным оптическим Wi-Fi, безлимитным кофе и чаем для продуктивной работы.",
    image: ZONE_IMAGES.coworking,
    badge: "Wi-Fi 100 Мбит",
    tagline: "Работайте с комфортом"
  },
  {
    id: "birthdays",
    title: "Уютные залы для праздников",
    description: "Аренда отдельных изолированных комнат для дней рождения, тематических вечеринок, турниров или вашей собственной игры в Мафию.",
    image: ZONE_IMAGES.birthdays,
    badge: "До 25 человек",
    tagline: "Отметьте событие ярко"
  }
];

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) return savedTheme === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    zone: "boardgames"
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<any | null>(null);

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Set default date to today in booking form
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setBookingForm((prev) => ({ ...prev, date: today }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!bookingForm.name.trim()) {
      errors.name = "Пожалуйста, введите ваше имя";
    }
    if (!bookingForm.phone.trim() || bookingForm.phone.replace(/\D/g, "").length < 7) {
      errors.phone = "Введите корректный номер телефона";
    }
    if (!bookingForm.date) {
      errors.date = "Выберите дату посещения";
    }
    if (!bookingForm.time) {
      errors.time = "Выберите время посещения";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call to register booking
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingSuccess({ ...bookingForm });
      // Reset form
      const today = new Date().toISOString().split("T")[0];
      setBookingForm({
        name: "",
        phone: "",
        date: today,
        time: "",
        guests: "2",
        zone: "boardgames"
      });
    }, 1200);
  };

  // Nav items for Floating Dock
  const navItems = [
    { title: "Главная", icon: <IconHome className="h-5 w-5" />, href: "#home" },
    { title: "О нас", icon: <IconInfoCircle className="h-5 w-5" />, href: "#about" },
    { title: "Пространства", icon: <IconPhoto className="h-5 w-5" />, href: "#gallery" },
    { title: "Отзывы", icon: <IconMessageStar className="h-5 w-5" />, href: "#reviews" },
    { title: "Бронирование", icon: <IconCalendarEvent className="h-5 w-5" />, href: "#booking" }
  ];

  const getZoneLabel = (zoneId: string) => {
    switch (zoneId) {
      case "boardgames": return "Зона настольных игр";
      case "consoles": return "Консоли & Игры";
      case "coworking": return "Коворкинг & Тишина";
      case "birthdays": return "Уютные залы / Мафия";
      default: return zoneId;
    }
  };

  return (
    <div id="root-container" className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 font-sans transition-colors duration-300">
      
      {/* HEADER BAR */}
      <header id="header-bar" className="fixed top-0 inset-x-0 z-50 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-900/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group cursor-pointer" id="logo-link">
            <div className="h-9 w-9 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-all">
              П
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight text-neutral-950 dark:text-white leading-none">Песочница</span>
              <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono tracking-wider">АНТИКАФЕ • КРАСНОДАР</span>
            </div>
          </a>

          {/* Controls */}
          <div className="flex items-center gap-3" id="header-controls">
            
            {/* Quick Contacts Desktop */}
            <div className="hidden lg:flex items-center gap-4 text-xs font-medium text-neutral-600 dark:text-neutral-400 mr-2">
              <a href="tel:+79991234567" className="flex items-center gap-1.5 hover:text-emerald-500 transition-colors">
                <IconPhone className="h-3.5 w-3.5" />
                +7 (918) 111-22-33
              </a>
              <span className="flex items-center gap-1.5 text-neutral-500">
                <IconMapPin className="h-3.5 w-3.5 text-emerald-500" />
                Краснодар, ул. Красная, 124
              </span>
            </div>

            {/* Theme switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 flex items-center justify-center border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 transition-all cursor-pointer shadow-sm active:scale-95"
              title={darkMode ? "Включить светлую тему" : "Включить темную тему"}
              id="theme-toggle-btn"
            >
              {darkMode ? <IconSun className="h-5 w-5 text-amber-400" /> : <IconMoon className="h-5 w-5 text-emerald-600" />}
            </button>

            {/* CTA Header button */}
            <a
              href="#booking"
              className="hidden sm:inline-flex items-center gap-1.5 px-4.5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 rounded-xl shadow-md shadow-emerald-600/10 transition-all duration-150 active:scale-95 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
              }}
              id="header-booking-btn"
            >
              Забронировать
              <IconChevronRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* FLOATING NAVIGATION DOCK */}
      <div id="floating-dock-container" className="fixed bottom-6 left-0 right-0 z-50 pointer-events-none flex justify-center px-4">
        <div className="pointer-events-auto">
          <FloatingDock items={navItems} />
        </div>
      </div>

      {/* HERO SECTION */}
      <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden relative">
        
        {/* Background Gradients */}
        <div className="absolute top-20 left-1/4 w-80 h-80 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-emerald-600/10 dark:bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left" id="hero-left-content">
              
              {/* Rating Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200 dark:bg-neutral-900/90 dark:border-neutral-800 text-xs font-semibold mb-6 shadow-sm"
              >
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  4.9 ★ 363 отзыва в Яндекс.Картах
                </span>
              </motion.div>

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-neutral-950 dark:text-white leading-tight"
              >
                Антикафе <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-500 dark:from-emerald-400 dark:to-green-300">
                  «Песочница»
                </span>
                <span className="text-3xl sm:text-4xl lg:text-5xl block mt-2 text-neutral-800 dark:text-neutral-300 font-bold">
                  в Краснодаре
                </span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 mt-6 max-w-2xl leading-relaxed"
              >
                Уникальное уютное пространство на 2 этажа, созданное для вашего отдыха, игр и работы. 
                Мы даем полную свободу: платите только за время, а чай, кофе, сладости и все развлечения 
                уже включены в стоимость!
              </motion.p>

              {/* Price Context & Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 w-full sm:w-auto"
              >
                <a
                  href="#booking"
                  className="px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-bold text-center shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200 active:scale-98 cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Забронировать место
                </a>
                
                <a
                  href="#about"
                  className="px-8 py-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-bold text-center transition-all duration-200 active:scale-98 cursor-pointer"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Узнать больше
                </a>

                {/* Price Label */}
                <div className="flex flex-col justify-center px-4 py-2 border-l border-neutral-300 dark:border-neutral-800 text-left">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-mono">ПРИЯТНЫЙ ТАРИФ</span>
                  <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 leading-tight">Безлимит — всего 500₽</span>
                </div>
              </motion.div>

              {/* Fast Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-neutral-200/80 dark:border-neutral-900/80 w-full"
              >
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-neutral-950 dark:text-white leading-none">2</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 font-mono uppercase">Этажа развлечений</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-neutral-950 dark:text-white leading-none">150+</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 font-mono uppercase">Настольных игр</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-black text-neutral-950 dark:text-white leading-none">4</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 font-mono uppercase">Игровые консоли</p>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive Card / Visual Preview */}
            <div className="lg:col-span-5 flex justify-center" id="hero-right-visual">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative w-full max-w-sm aspect-[4/5] rounded-3xl bg-neutral-900 text-white overflow-hidden shadow-2xl border border-neutral-800"
              >
                {/* Hero image preview */}
                <img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800"
                  alt="Cozy anticafe games atmosphere"
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glassy overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent flex flex-col justify-end p-6" />

                {/* Overlying Tag info */}
                <div className="relative z-10 text-left">
                  <div className="px-3 py-1 rounded-full bg-emerald-500 text-[10px] font-bold uppercase tracking-wider inline-block mb-3">
                    ЖДЕМ ВАС СЕГОДНЯ
                  </div>
                  <h3 className="text-xl font-bold text-white">Место, где время течет правильно</h3>
                  <p className="text-xs text-neutral-300 mt-2">
                    Приносите свою еду, играйте до глубокой ночи или спокойно работайте в режиме коворкинга. Мы открыты для вас.
                  </p>
                  
                  {/* Floating Micro-Badge */}
                  <div className="mt-4 flex items-center gap-2.5 bg-neutral-900/80 backdrop-blur border border-neutral-800 p-2.5 rounded-2xl">
                    <div className="h-8 w-8 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center">
                      <IconCoffee className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-neutral-400 font-mono">БЕЗЛИМИТНО</span>
                      <span className="text-xs font-bold text-white">Кофе, элитный чай, печеньки</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT / FEATURES SECTION */}
      <section id="about" className="py-20 bg-white dark:bg-neutral-900/40 border-y border-neutral-200/80 dark:border-neutral-900/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">ЧТО ТАКОЕ ПЕСОЧНИЦА</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white mt-3">
              Пространство абсолютного комфорта
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed">
              Мы объединили всё лучшее для отдыха и работы под одной крышей. Вам больше не нужно выбирать между шумным баром, тихим коворкингом или скучной квартирой.
            </p>
          </div>

          {/* Features Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="features-bento">
            
            {/* Feature 1 */}
            <div className="group bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 rounded-3xl transition-all duration-200 hover:border-emerald-500/40 hover:-translate-y-1">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <IconBuilding className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-5">2 этажа развлечений</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                Огромное разделенное пространство с продуманной планировкой. На первом этаже царит дух общения и веселья, а на втором можно уединиться.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 rounded-3xl transition-all duration-200 hover:border-emerald-500/40 hover:-translate-y-1">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <IconDice5 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-5">150+ Настольных игр</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                Самая полная коллекция настолок в Краснодаре — от быстрых пати-геймов до вдумчивых кооперативов. Наши гейм-мастера объяснят любые правила!
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 rounded-3xl transition-all duration-200 hover:border-emerald-500/40 hover:-translate-y-1">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <IconBrandXbox className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-5">Приставки & Сенсоры</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                PlayStation и Xbox с новейшими контроллерами и датчиками движения. Танцуйте, соревнуйтесь в спортивных симуляторах или проходите экшн-хиты.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 rounded-3xl transition-all duration-200 hover:border-emerald-500/40 hover:-translate-y-1">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <IconCoffee className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-5">Безлимитный чай и кофе</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                Свежесваренный зерновой кофе, десятки сортов классического и элитного китайского чая, а также печенье без каких-либо ограничений.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 rounded-3xl transition-all duration-200 hover:border-emerald-500/40 hover:-translate-y-1">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <IconDeviceLaptop className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-5">Удобный коворкинг</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                Высокоскоростной оптоволоконный интернет, розетки у каждого рабочего места и тихая спокойная зона, где никто не будет отвлекать от проектов.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 rounded-3xl transition-all duration-200 hover:border-emerald-500/40 hover:-translate-y-1">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <IconUsers className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-5">Обособленные залы</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                Специальные уединенные зоны для отдельных компаний. Идеально подходят для проведения дней рождения, мафии, брейнштормов или кинопросмотров.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* GALLERY / SPACE ZONES SECTION */}
      <section id="gallery" className="py-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">НАШИ ПРОСТРАНСТВА</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white mt-3">
              Исследуйте зоны «Песочницы»
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed">
              Каждый уголок нашего антикафе спроектирован с любовью. Наведите курсор на карточки, чтобы ощутить объем и рассмотреть детали наших зон.
            </p>
          </div>

          {/* Interactive 3D Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-4" id="space-zones-3d-grid">
            {ZONES.map((zone) => (
              <div key={zone.id} className="w-full">
                <CardContainer containerClassName="py-4 w-full">
                  <CardBody className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 w-full max-w-md lg:max-w-xl text-left flex flex-col justify-between">
                    <div>
                      {/* Badge & Tagline */}
                      <div className="flex justify-between items-center mb-4">
                        <CardItem translateZ={40} className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-mono">
                          {zone.tagline}
                        </CardItem>
                        <CardItem translateZ={50} className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] uppercase font-mono border border-emerald-100 dark:border-emerald-900/60">
                          {zone.badge}
                        </CardItem>
                      </div>

                      {/* Image card item */}
                      <CardItem translateZ={60} className="w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-neutral-100 dark:border-neutral-800">
                        <img
                          src={zone.image}
                          alt={zone.title}
                          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </CardItem>

                      {/* Title */}
                      <CardItem translateZ={50} as="h3" className="text-xl sm:text-2xl font-black text-neutral-950 dark:text-white leading-tight">
                        {zone.title}
                      </CardItem>

                      {/* Description */}
                      <CardItem translateZ={30} as="p" className="text-sm text-neutral-600 dark:text-neutral-400 mt-3 leading-relaxed">
                        {zone.description}
                      </CardItem>
                    </div>

                    {/* Actions inside Card */}
                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                      <CardItem translateZ={40} className="text-xs font-bold text-neutral-400 font-mono">
                        {zone.id === "birthdays" ? "Аренда от 1500₽/час" : "Входит в безлимит 500₽"}
                      </CardItem>
                      
                      <CardItem translateZ={50} as="button" 
                        onClick={() => {
                          setBookingForm(prev => ({ ...prev, zone: zone.id }));
                          document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-xs font-bold rounded-xl shadow transition-colors duration-150 cursor-pointer"
                      >
                        Выбрать эту зону
                      </CardItem>
                    </div>
                  </CardBody>
                </CardContainer>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-20 bg-white dark:bg-neutral-900/40 border-y border-neutral-200/80 dark:border-neutral-900/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">ОТЗЫВЫ ГОСТЕЙ</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white mt-3">
              Что о нас говорят посетители
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-4 leading-relaxed">
              Мы гордимся нашими высокими стандартами уюта и чистоты. Читайте реальные впечатления гостей, которые регулярно приходят к нам отдыхать и работать.
            </p>
          </div>

          {/* Animated Testimonials Layout */}
          <div className="mt-8" id="testimonials-component-wrapper">
            <AnimatedTestimonials testimonials={REVIEWS_DATA} autoplay={true} />
          </div>

          {/* Map & Card Info block */}
          <div className="max-w-4xl mx-auto mt-16 p-6 sm:p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">РЕЙТИНГ ЯНДЕКС.КАРТЫ</span>
              <h3 className="text-xl font-bold text-neutral-950 dark:text-white mt-1">Оценка 4.9 из 5★</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">Более 360 честных подробных отзывов от реальных краснодарцев.</p>
            </div>
            <a 
              href="https://yandex.ru/maps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-xs font-bold text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 transition-all flex items-center gap-1.5 active:scale-98"
            >
              Смотреть на картах
              <IconChevronRight className="h-4 w-4" />
            </a>
          </div>

        </div>
      </section>

      {/* SEATS BOOKING SECTION */}
      <section id="booking" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Booking Form */}
            <div className="lg:col-span-7 flex flex-col justify-center" id="booking-form-wrapper">
              
              <div className="text-left mb-8">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">БРОНИРОВАНИЕ СТОЛОВ</span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-950 dark:text-white mt-2">
                  Зарезервируйте ваш уютный вечер
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-3 max-w-xl">
                  Заполните простую форму ниже, чтобы забронировать отдельный стол или арендовать целую комнату. Наш менеджер перезвонит вам в течение 10 минут!
                </p>
              </div>

              {/* Form Card Container */}
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800/80 p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden text-left">
                
                <AnimatePresence mode="wait">
                  {!bookingSuccess ? (
                    <motion.form
                      key="booking-form"
                      onSubmit={handleBookingSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      {/* Grid for Name & Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        
                        {/* Name Field */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-name" className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Ваше Имя
                          </label>
                          <input
                            type="text"
                            id="form-name"
                            name="name"
                            placeholder="Например, Александр"
                            value={bookingForm.name}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all ${
                              formErrors.name ? "border-red-500" : "border-neutral-200 dark:border-neutral-800"
                            }`}
                          />
                          {formErrors.name && (
                            <span className="text-[11px] text-red-500 font-medium flex items-center gap-1 mt-0.5">
                              <IconAlertCircle className="h-3 w-3" />
                              {formErrors.name}
                            </span>
                          )}
                        </div>

                        {/* Phone Field */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-phone" className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Номер Телефона
                          </label>
                          <input
                            type="tel"
                            id="form-phone"
                            name="phone"
                            placeholder="+7 (999) 000-00-00"
                            value={bookingForm.phone}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all ${
                              formErrors.phone ? "border-red-500" : "border-neutral-200 dark:border-neutral-800"
                            }`}
                          />
                          {formErrors.phone && (
                            <span className="text-[11px] text-red-500 font-medium flex items-center gap-1 mt-0.5">
                              <IconAlertCircle className="h-3 w-3" />
                              {formErrors.phone}
                            </span>
                          )}
                        </div>

                      </div>

                      {/* Grid for Date & Time */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        
                        {/* Date field */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-date" className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Дата Посещения
                          </label>
                          <input
                            type="date"
                            id="form-date"
                            name="date"
                            value={bookingForm.date}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all ${
                              formErrors.date ? "border-red-500" : "border-neutral-200 dark:border-neutral-800"
                            }`}
                          />
                          {formErrors.date && (
                            <span className="text-[11px] text-red-500 font-medium flex items-center gap-1 mt-0.5">
                              <IconAlertCircle className="h-3 w-3" />
                              {formErrors.date}
                            </span>
                          )}
                        </div>

                        {/* Time field */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-time" className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Время Прибытия
                          </label>
                          <input
                            type="time"
                            id="form-time"
                            name="time"
                            value={bookingForm.time}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all ${
                              formErrors.time ? "border-red-500" : "border-neutral-200 dark:border-neutral-800"
                            }`}
                          />
                          {formErrors.time && (
                            <span className="text-[11px] text-red-500 font-medium flex items-center gap-1 mt-0.5">
                              <IconAlertCircle className="h-3 w-3" />
                              {formErrors.time}
                            </span>
                          )}
                        </div>

                      </div>

                      {/* Grid for Guests & Zone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        
                        {/* Guests count */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-guests" className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Количество Гостей
                          </label>
                          <select
                            id="form-guests"
                            name="guests"
                            value={bookingForm.guests}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                          >
                            <option value="1">1 человек</option>
                            <option value="2">2 человека</option>
                            <option value="3-4">3-4 человека</option>
                            <option value="5-8">5-8 человек</option>
                            <option value="9+">Более 9 человек (аренда зала)</option>
                          </select>
                        </div>

                        {/* Preferred Zone */}
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="form-zone" className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                            Какая Зона Интересует?
                          </label>
                          <select
                            id="form-zone"
                            name="zone"
                            value={bookingForm.zone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-sm font-medium focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                          >
                            <option value="boardgames">Зона настольных игр</option>
                            <option value="consoles">Приставки PS/Xbox</option>
                            <option value="coworking">Коворкинг-тишина</option>
                            <option value="birthdays">Комната под праздник/Мафию</option>
                          </select>
                        </div>

                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-150 active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Отправляем заявку...
                          </>
                        ) : (
                          "Отправить заявку"
                        )}
                      </button>

                      {/* Small Privacy Consent */}
                      <p className="text-[11px] text-center text-neutral-400 dark:text-neutral-500">
                        Нажимая кнопку, вы соглашаетесь с правилами обработки персональных данных.
                      </p>

                    </motion.form>
                  ) : (
                    // Success View
                    <motion.div
                      key="booking-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-10 text-center flex flex-col items-center"
                    >
                      <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 border border-emerald-200 dark:border-emerald-800">
                        <IconCheck className="h-8 w-8 stroke-[3]" />
                      </div>
                      
                      <h3 className="text-2xl font-extrabold text-neutral-950 dark:text-white">
                        Заявка принята, {bookingSuccess.name}!
                      </h3>
                      
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-3 max-w-sm">
                        Отлично! Мы временно заблокировали столик на ваше имя. Наш администратор позвонит на номер <span className="font-bold">{bookingSuccess.phone}</span> в течение 10 минут для подтверждения брони.
                      </p>

                      {/* Booking Summary Box */}
                      <div className="w-full max-w-sm bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 mt-6 space-y-2 text-left text-xs font-medium text-neutral-600 dark:text-neutral-400">
                        <div className="flex justify-between">
                          <span>Дата посещения:</span>
                          <span className="font-bold text-neutral-900 dark:text-white">{bookingSuccess.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Время прибытия:</span>
                          <span className="font-bold text-neutral-900 dark:text-white">{bookingSuccess.time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Количество гостей:</span>
                          <span className="font-bold text-neutral-900 dark:text-white">{bookingSuccess.guests} чел.</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Выбранная зона:</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">{getZoneLabel(bookingSuccess.zone)}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setBookingSuccess(null)}
                        className="mt-8 px-6 py-2.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 font-bold text-xs rounded-xl border border-neutral-200 dark:border-neutral-700 transition-colors cursor-pointer"
                      >
                        Забронировать еще раз
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

            {/* Right Column: Contact info & Price table */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="booking-info-sidebar">
              
              {/* Tariffs Card */}
              <div className="bg-neutral-100/60 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800/80 p-6 rounded-3xl text-left flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-7 w-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                      <IconClock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-sm font-bold text-neutral-900 dark:text-white uppercase tracking-wider font-mono">НАШИ ТАРИФЫ</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-neutral-950 dark:text-white leading-tight">Простые, демократичные цены</h3>
                  <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                    Платите поминутно или берите безлимитный день. Мы доверяем нашим гостям, поэтому у нас нет скрытых наценок.
                  </p>

                  <div className="mt-6 space-y-4">
                    
                    {/* Tariff Option 1 */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block">Поминутный тариф</span>
                        <span className="text-[10px] text-neutral-400 font-medium">Для быстрых встреч и работы</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 block">3₽ / минута</span>
                        <span className="text-[9px] text-neutral-400 font-mono">ПЕРВЫЙ ЧАС ФИКС</span>
                      </div>
                    </div>

                    {/* Tariff Option 2 */}
                    <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent dark:from-emerald-500/5 dark:to-transparent border border-emerald-500/20 flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block flex items-center gap-1">
                          Дневной Безлимит
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-white text-[8px] font-black uppercase">ХИТ</span>
                        </span>
                        <span className="text-[10px] text-neutral-400 font-medium">Сидите хоть с открытия до закрытия</span>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-black text-emerald-600 dark:text-emerald-400 block">500₽</span>
                        <span className="text-[9px] text-neutral-400 font-mono">ЦЕЛЫЙ ДЕНЬ</span>
                      </div>
                    </div>

                    {/* Tariff Option 3 */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
                      <div>
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block">Аренда отдельного зала</span>
                        <span className="text-[10px] text-neutral-400 font-medium">Для дней рождения и корпоративов</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 block">от 1500₽ / час</span>
                        <span className="text-[9px] text-neutral-400 font-mono">ДО 25 ЧЕЛОВЕК</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Opening Hours Note */}
                <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-start gap-2 bg-amber-500/10 p-3 rounded-2xl">
                  <IconAlertCircle className="h-4.5 w-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-amber-600 dark:text-amber-400">Внимание к расписанию:</span>
                    <span className="font-normal text-[11px] text-neutral-500 dark:text-neutral-400 leading-normal block mt-1">
                      Стандартные часы: с 12:00 до 00:00 (Пт-Сб до 02:00). В праздничные дни расписание может незначительно меняться. Всегда проверяйте соцсети!
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* MAP & ADDRESS SECTION */}
      <section id="location" className="py-16 bg-neutral-100/50 dark:bg-neutral-900/30 border-t border-neutral-200/80 dark:border-neutral-900/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Address Left Block */}
            <div className="lg:col-span-5 text-left" id="location-details">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">ГДЕ МЫ НАХОДИМСЯ</span>
              <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 dark:text-white tracking-tight mt-2">
                Ждем вас в центре Краснодара
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-3 leading-relaxed">
                Наше антикафе находится в самом сердце города. До нас легко добраться на общественном транспорте или личном автомобиле. Вокруг много парковочных мест!
              </p>

              <div className="mt-6 space-y-4">
                
                {/* Map Item 1 */}
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-emerald-500">
                    <IconMapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 font-mono uppercase block">АДРЕС</span>
                    <span className="text-sm font-bold text-neutral-950 dark:text-white">г. Краснодар, ул. Красная, д. 124 (2 этаж)</span>
                  </div>
                </div>

                {/* Map Item 2 */}
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-emerald-500">
                    <IconClock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 font-mono uppercase block">ЧАСЫ РАБОТЫ</span>
                    <span className="text-sm font-bold text-neutral-950 dark:text-white">Вс - Чт: 12:00 – 00:00 | Пт - Сб: 12:00 – 02:00</span>
                  </div>
                </div>

                {/* Map Item 3 */}
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-emerald-500">
                    <IconPhone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 font-mono uppercase block">ТЕЛЕФОН</span>
                    <a href="tel:+79181112233" className="text-sm font-bold text-neutral-950 dark:text-white hover:text-emerald-500 transition-colors">
                      +7 (918) 111-22-33
                    </a>
                  </div>
                </div>

              </div>

              {/* Social Channels Button Group */}
              <div className="mt-8 flex gap-3 flex-wrap">
                <a 
                  href="https://t.me" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-xs font-bold text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer"
                >
                  <IconBrandTelegram className="h-4.5 w-4.5 text-sky-500" />
                  Мы в Telegram
                </a>
                <a 
                  href="https://vk.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-xs font-bold text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer"
                >
                  <IconBrandVk className="h-4.5 w-4.5 text-blue-500" />
                  Мы во ВКонтакте
                </a>
              </div>

            </div>

            {/* Interactive Mock Map Right Block */}
            <div className="lg:col-span-7" id="interactive-map-container">
              <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-lg">
                
                {/* SVG-based modern schematic map design that looks incredible & matches light/dark themes perfectly */}
                <div className="absolute inset-0 bg-[#f1f3f4] dark:bg-[#1a1c1e] flex items-center justify-center transition-colors duration-300">
                  
                  {/* Streets Grid */}
                  <svg className="absolute inset-0 w-full h-full opacity-60 dark:opacity-30" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-neutral-300 dark:text-neutral-700" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Simulated Major Streets */}
                    <line x1="0" y1="120" x2="100%" y2="120" stroke="currentColor" strokeWidth="20" className="text-white dark:text-neutral-800" />
                    <line x1="200" y1="0" x2="200" y2="100%" stroke="currentColor" strokeWidth="24" className="text-white dark:text-neutral-800" />
                    <line x1="0" y1="280" x2="100%" y2="280" stroke="currentColor" strokeWidth="16" className="text-white dark:text-neutral-800" />

                    {/* Park Zone */}
                    <rect x="230" y="20" width="120" height="80" rx="8" fill="currentColor" className="text-emerald-500/10 dark:text-emerald-500/5" />
                  </svg>

                  {/* Street Names */}
                  <div className="absolute top-[110px] left-8 text-[9px] font-bold font-mono tracking-wider text-neutral-400 uppercase select-none">
                    ул. Длинная
                  </div>
                  <div className="absolute top-[270px] left-8 text-[9px] font-bold font-mono tracking-wider text-neutral-400 uppercase select-none">
                    ул. Буденного
                  </div>
                  <div className="absolute top-12 left-[140px] text-[9px] font-bold font-mono tracking-wider text-neutral-400 uppercase rotate-90 origin-left select-none">
                    улица Красная
                  </div>

                  {/* Animated Pin and Indicator */}
                  <div className="absolute top-32 left-44 sm:left-48 flex flex-col items-center">
                    
                    {/* Floating Label */}
                    <div className="px-3 py-1.5 rounded-xl bg-neutral-900/90 text-white dark:bg-white dark:text-black shadow-lg border border-neutral-800 dark:border-neutral-200 text-[10px] font-bold mb-2 flex items-center gap-1.5 whitespace-nowrap animate-bounce">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                      Песочница • Красная, 124
                    </div>

                    {/* Interactive Marker */}
                    <div className="h-10 w-10 rounded-full bg-emerald-500/30 border-2 border-emerald-500 flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform">
                      <div className="h-4 w-4 rounded-full bg-emerald-500 shadow-inner" />
                    </div>

                  </div>

                </div>

                {/* Open in external navigator overlay */}
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <a 
                    href="https://yandex.ru/maps" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-3.5 py-2 bg-neutral-900/90 hover:bg-neutral-900 text-white text-[10px] font-bold rounded-xl border border-neutral-800 shadow backdrop-blur-sm transition-all"
                  >
                    Яндекс.Карты
                  </a>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-3.5 py-2 bg-neutral-900/90 hover:bg-neutral-900 text-white text-[10px] font-bold rounded-xl border border-neutral-800 shadow backdrop-blur-sm transition-all"
                  >
                    Google Maps
                  </a>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="app-footer" className="bg-neutral-100 dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-900/80 py-12 pb-24 md:pb-12 text-center transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo and Copyright */}
            <div className="flex items-center gap-2 text-left">
              <div className="h-8 w-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-base shadow-sm">
                П
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-neutral-950 dark:text-white leading-none">Песочница</span>
                <span className="text-[10px] text-neutral-400 mt-0.5">© 2026 Антикафе Песочница. Все права защищены.</span>
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-6 text-xs font-bold text-neutral-600 dark:text-neutral-400">
              <a href="#home" className="hover:text-emerald-500 transition-colors">Главная</a>
              <a href="#about" className="hover:text-emerald-500 transition-colors">О нас</a>
              <a href="#gallery" className="hover:text-emerald-500 transition-colors">Пространства</a>
              <a href="#reviews" className="hover:text-emerald-500 transition-colors">Отзывы</a>
              <a href="#booking" className="hover:text-emerald-500 transition-colors">Бронирование</a>
            </div>

            {/* Dev credit line */}
            <p className="text-[10px] text-neutral-400 dark:text-neutral-500">
              Создано с любовью для гостей Краснодара.
            </p>

          </div>

        </div>
      </footer>

    </div>
  );
}
