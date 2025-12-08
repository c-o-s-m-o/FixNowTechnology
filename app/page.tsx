"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Crosshair,
  Zap,
  Shield,
  Target,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Instagram,
  Youtube,
  Facebook,
  MapPin,
  Phone,
  Mail,
  Cpu,
  Wifi,
  Battery,
  MessageCircle,
  Info,
  CheckCircle2,
  BookOpen,
  Clock,
  BarChart,
  FileText,
  Users,
  Star,
  Globe,
  Award,
} from "lucide-react";

/* --- CSS CUSTOMIZADO --- */
const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;600;700&family=Rajdhani:wght@500;600;700&display=swap');

  :root {
    --neon-red: #ff003c;
    --dark-metal: #0a0a0a;
    --carbon: #111111;
  }

  body {
    background-color: var(--dark-metal);
    font-family: 'Chakra Petch', sans-serif;
    color: #fff;
    overflow-x: hidden;
  }

  .font-tech { font-family: 'Rajdhani', sans-serif; }

  /* Efeito de Corte Diagonal */
  .clip-angle {
    clip-path: polygon(0 0, 100% 0, 100% 90%, 0 100%);
  }
  @media (min-width: 768px) {
    .clip-angle {
      clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
    }
  }
  
  .clip-angle-reverse {
    clip-path: polygon(0 5%, 100% 0, 100% 100%, 0 100%);
  }
  @media (min-width: 768px) {
    .clip-angle-reverse {
      clip-path: polygon(0 15%, 100% 0, 100% 100%, 0 100%);
    }
  }

  .clip-button {
    clip-path: polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%);
  }
  
  .clip-modal {
    clip-path: polygon(5% 0, 100% 0, 100% 95%, 95% 100%, 0 100%, 0 5%);
  }

  /* Grid de Fundo "Cyber" */
  .cyber-grid {
    background-image: 
      linear-gradient(rgba(255, 0, 60, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 0, 60, 0.05) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  /* Animação de Scanline */
  .scanline {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--neon-red);
    opacity: 0.5;
    animation: scan 3s linear infinite;
    box-shadow: 0 0 10px var(--neon-red);
    pointer-events: none;
  }

  @keyframes scan {
    0% { top: 0%; opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { top: 100%; opacity: 0; }
  }

  /* Glitch Text Hover */
  .hover-glitch:hover {
    text-shadow: 2px 0 var(--neon-red), -2px 0 blue;
  }

  /* Hide Scrollbar */
  .scrollbar-hide::-webkit-scrollbar {
      display: none;
  }
  .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
  }
`;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Estados para Modais
  const [selectedDrone, setSelectedDrone] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showCommunityModal, setShowCommunityModal] = useState(false); // Novo estado para a comunidade

  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloqueia o scroll do corpo quando o menu mobile ou modais estão abertos
  useEffect(() => {
    if (
      mobileMenuOpen ||
      selectedDrone ||
      selectedCourse ||
      showCommunityModal
    ) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen, selectedDrone, selectedCourse, showCommunityModal]);

  // Lógica de Scroll Automático
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } =
          scrollContainerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollContainerRef.current.scrollBy({
            left: 320,
            behavior: "smooth",
          });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const scrollCarousel = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = direction === "left" ? -350 : 350;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Dados dos Drones
  const drones = [
    {
      model: "MAVIC 3 PRO",
      type: "CINEMATOGRAPHY",
      spec: "4/3 CMOS Hasselblad",
      battery: "46 Minutos",
      range: "15 km (O3+)",
      desc: "O auge da imagem aérea. Sistema de câmera tripla para criadores que exigem versatilidade e qualidade de cinema.",
      img: "https://images.pexels.com/photos/724925/pexels-photo-724925.jpeg?auto=compress&cs=tinysrgb&w=1260",
    },
    {
      model: "AVATA 2",
      type: "FPV EXPERIENCE",
      spec: "4K/60fps Super-Wide",
      battery: "23 Minutos",
      range: "13 km (O4)",
      desc: "Voo imersivo redefinido. Sinta a adrenalina do voo FPV com segurança avançada e controles de movimento intuitivos.",
      img: "https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=1260",
    },
    {
      model: "MINI 4 PRO",
      type: "ULTRALIGHT",
      spec: "<249g Regulation Free",
      battery: "34 Minutos",
      range: "20 km (FHD)",
      desc: "Poderoso e portátil. O drone mini mais avançado da DJI, perfeito para criadores em movimento e viagens.",
      img: "https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1260",
    },
    {
      model: "AIR 3",
      type: "ALL-ROUNDER",
      spec: "Dual-Camera System",
      battery: "46 Minutos",
      range: "20 km (O4)",
      desc: "O equilíbrio perfeito. Duas câmeras primárias para capturar detalhes impressionantes em qualquer cenário.",
      img: "https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&cs=tinysrgb&w=1260",
    },
    {
      model: "INSPIRE 3",
      type: "CINEMA PRO",
      spec: "8K Full-Frame Cinema",
      battery: "28 Minutos",
      range: "15 km (Dual)",
      desc: "A escolha de Hollywood. Agilidade, estabilidade e qualidade de imagem inigualável para produções de alto nível.",
      img: "https://images.pexels.com/photos/1034812/pexels-photo-1034812.jpeg?auto=compress&cs=tinysrgb&w=1260",
    },
    {
      model: "MATRICE 30T",
      type: "ENTERPRISE",
      spec: "Thermal & Zoom Hybrid",
      battery: "41 Minutos",
      range: "15 km (Enterprise)",
      desc: "Robusto e pronto para missão. Câmera térmica e zoom potente para inspeções, busca e salvamento.",
      img: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260",
    },
  ];

  // Dados dos Cursos
  const courses = [
    {
      id: 1,
      title: "Certificação de Piloto",
      short: "Piloto Profissional",
      duration: "40 Horas",
      level: "Iniciante ao Avançado",
      desc: "A formação completa para quem deseja trabalhar profissionalmente. Inclui legislação ANAC/DECEA, segurança de voo e pilotagem prática intensiva.",
      modules: [
        "Legislação Aeronáutica (ANAC/DECEA)",
        "Meteorologia Aplicada",
        "Procedimentos de Emergência",
        "Pilotagem Prática Avançada",
      ],
      icon: CheckCircle2,
    },
    {
      id: 2,
      title: "Fotogrametria Avançada",
      short: "Mapeamento Aéreo",
      duration: "32 Horas",
      level: "Intermediário",
      desc: "Domine o mapeamento aéreo com drones. Aprenda a planejar missões autônomas e processar imagens para gerar ortomosaicos e modelos 3D.",
      modules: [
        "Planejamento de Missão (Waypoints)",
        "Captura de Dados 3D",
        "Processamento em Nuvem",
        "Análise de Terreno",
      ],
      icon: MapPin,
    },
    {
      id: 3,
      title: "Edição de Vídeo Aéreo",
      short: "Cinematografia",
      duration: "24 Horas",
      level: "Avançado",
      desc: "Eleve o nível das suas filmagens. Técnicas de color grading (D-Log), estabilização na pós-produção e storytelling visual.",
      modules: [
        "Color Grading D-Log/D-Cinelike",
        "Sound Design Imersivo",
        "Técnicas de Corte Dinâmico",
        "Exportação Multiplataforma",
      ],
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen relative">
      <style>{customStyles}</style>

      {/* --- MODAL DRONES --- */}
      {selectedDrone && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#0f0f0f] border border-red-600/50 w-full max-w-4xl max-h-[90vh] overflow-y-auto clip-modal relative shadow-[0_0_50px_rgba(255,0,60,0.2)] flex flex-col md:flex-row">
            <button
              onClick={() => setSelectedDrone(null)}
              className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 hover:text-red-500 transition-colors rounded-full"
            >
              <X size={24} />
            </button>
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img
                src={selectedDrone.img}
                alt={selectedDrone.model}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] to-transparent md:bg-gradient-to-r"></div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 uppercase tracking-widest">
                  {selectedDrone.type}
                </span>
              </div>
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-4xl font-bold uppercase italic mb-2">
                {selectedDrone.model}
              </h2>
              <div className="w-16 h-1 bg-red-600 mb-6"></div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {selectedDrone.desc}
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-500 font-mono text-sm flex items-center gap-2">
                    <Wifi size={16} /> Transmissão
                  </span>
                  <span className="text-white font-bold">
                    {selectedDrone.range}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-500 font-mono text-sm flex items-center gap-2">
                    <Battery size={16} /> Bateria
                  </span>
                  <span className="text-white font-bold">
                    {selectedDrone.battery}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-500 font-mono text-sm flex items-center gap-2">
                    <Crosshair size={16} /> Sensor
                  </span>
                  <span className="text-white font-bold">
                    {selectedDrone.spec}
                  </span>
                </div>
              </div>
              <div className="flex gap-4">
                <a
                  href={`https://wa.me/5511999999999?text=Olá, tenho interesse no drone ${selectedDrone.model}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-red-600 hover:bg-white hover:text-black text-white py-4 font-bold uppercase tracking-widest clip-button transition-all text-center flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} /> Negociar
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL CURSOS (ACADEMY) --- */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#0f0f0f] border-t-4 border-red-600 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-[0_0_60px_rgba(255,0,60,0.15)] flex flex-col">
            <button
              onClick={() => setSelectedCourse(null)}
              className="absolute top-4 right-4 z-10 text-gray-400 hover:text-red-500 transition-colors"
            >
              <X size={28} />
            </button>
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-2 text-red-600 font-mono text-sm uppercase tracking-widest">
                <BookOpen size={16} />
                <span>Fix Now Academy</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold uppercase italic text-white mb-6">
                {selectedCourse.title}
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white/5 p-4 border border-white/10">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <Clock size={16} />{" "}
                    <span className="text-xs uppercase">Duração</span>
                  </div>
                  <div className="text-xl font-bold text-white">
                    {selectedCourse.duration}
                  </div>
                </div>
                <div className="bg-white/5 p-4 border border-white/10">
                  <div className="flex items-center gap-2 text-gray-400 mb-1">
                    <BarChart size={16} />{" "}
                    <span className="text-xs uppercase">Nível</span>
                  </div>
                  <div className="text-xl font-bold text-white">
                    {selectedCourse.level}
                  </div>
                </div>
              </div>
              <div className="mb-8">
                <h4 className="text-red-600 font-bold uppercase mb-3 flex items-center gap-2">
                  <FileText size={18} /> O que você vai aprender
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {selectedCourse.desc}
                </p>
                <ul className="space-y-2">
                  {selectedCourse.modules.map((mod, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-gray-400 text-sm"
                    >
                      <div className="mt-1 w-1.5 h-1.5 bg-red-600 rounded-full shrink-0"></div>
                      {mod}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`https://wa.me/5511999999999?text=Olá, gostaria de saber mais sobre o curso de ${selectedCourse.title}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-white text-black hover:bg-red-600 hover:text-white py-4 font-bold uppercase tracking-widest clip-button transition-all text-center block"
              >
                Garantir Vaga
              </a>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL COMUNIDADE (SQUAD DETAILED) --- */}
      {showCommunityModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-[#0a0a0a] border border-red-600/30 w-full max-w-5xl max-h-[90vh] overflow-y-auto relative shadow-[0_0_80px_rgba(255,0,60,0.1)] flex flex-col">
            <button
              onClick={() => setShowCommunityModal(false)}
              className="absolute top-6 right-6 z-20 bg-white/10 p-2 rounded-full hover:bg-red-600 transition-colors"
            >
              <X size={24} className="text-white" />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              {/* Left Side: Visual & Intro */}
              <div className="md:w-2/5 relative min-h-[300px] md:min-h-full">
                <img
                  src="https://images.pexels.com/photos/1034812/pexels-photo-1034812.jpeg?auto=compress&cs=tinysrgb&w=1260"
                  alt="Squad Meeting"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-red-900/40 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h2 className="text-4xl md:text-5xl font-bold uppercase italic text-white mb-2 leading-none">
                    Squad <br />
                    <span className="text-red-500">Fix Now</span>
                  </h2>
                  <p className="text-gray-300 text-sm font-mono border-l-2 border-red-500 pl-3">
                    A elite dos pilotos de drone no Brasil.
                  </p>
                </div>
              </div>

              {/* Right Side: Benefits */}
              <div className="md:w-3/5 p-8 md:p-12 bg-[#0a0a0a]">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold uppercase mb-4 flex items-center gap-2">
                    <Star className="text-red-500" /> Benefícios Exclusivos
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    Ao adquirir produtos ou realizar manutenções na Fix Now,
                    você não leva apenas um equipamento ou serviço. Você ganha
                    acesso vitalício a um ecossistema de profissionais e
                    entusiastas.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 mb-10">
                  <div className="flex gap-4">
                    <div className="bg-white/5 p-3 h-fit rounded border border-white/10">
                      <Users size={24} className="text-red-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-sm">
                        Networking Premium
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Conecte-se com pilotos de cinema, agrimensura e
                        inspeção. Troque experiências e feche parcerias.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/5 p-3 h-fit rounded border border-white/10">
                      <Globe size={24} className="text-red-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-sm">
                        Marketplace Verificado
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Acesso a grupo exclusivo para compra e venda de
                        equipamentos usados com procedência verificada pela Fix
                        Now.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/5 p-3 h-fit rounded border border-white/10">
                      <Award size={24} className="text-red-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-sm">
                        Workshops & Eventos
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Convites prioritários para workshops de tecnologia,
                        lançamentos DJI e encontros de voo (Fly Days).
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/5 p-3 h-fit rounded border border-white/10">
                      <MessageCircle size={24} className="text-red-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-sm">
                        Suporte Prioritário
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Canal direto com nossos técnicos para tirar dúvidas
                        rápidas sobre configurações e falhas.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-red-900/10 border border-red-600/30 p-6 rounded text-center">
                  <p className="text-white font-bold uppercase mb-4">
                    Já é cliente Fix Now?
                  </p>
                  <a
                    href="https://wa.me/5511999999999?text=Olá, sou cliente Fix Now e gostaria de entrar na comunidade!"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-red-600 hover:bg-white hover:text-black text-white py-3 px-8 font-bold uppercase tracking-widest clip-button transition-all"
                  >
                    Solicitar Acesso Agora
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Floating Action Button */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-all duration-300 group flex items-center justify-center border border-white/10"
      >
        <MessageCircle
          size={28}
          className="group-hover:rotate-12 transition-transform"
        />
      </a>

      {/* --- HUD OVERLAYS --- */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-40 p-4 hidden lg:block">
        <div className="absolute top-4 left-4 w-32 h-32 border-l-2 border-t-2 border-red-600/30 rounded-tl-3xl"></div>
        <div className="absolute top-4 right-4 w-32 h-32 border-r-2 border-t-2 border-red-600/30 rounded-tr-3xl"></div>
        <div className="absolute bottom-4 left-4 w-32 h-32 border-l-2 border-b-2 border-red-600/30 rounded-bl-3xl"></div>
        <div className="absolute bottom-4 right-4 w-32 h-32 border-r-2 border-b-2 border-red-600/30 rounded-br-3xl"></div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-red-600/50 text-xs font-mono tracking-[0.5em]">
          SYSTEM_READY // FIX_NOW_V2.0
        </div>
      </div>

      {/* --- NAVBAR --- */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? "bg-black border-b border-red-600/30 py-3"
            : "bg-transparent py-4 md:py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer group z-50"
            onClick={() => window.scrollTo(0, 0)}
          >
            <div className="relative w-8 h-8 md:w-10 md:h-10 bg-red-600 clip-button flex items-center justify-center group-hover:bg-white transition-colors">
              <Crosshair className="text-black" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold leading-none tracking-tighter">
                FIX <span className="text-red-600">NOW</span>
              </span>
              <span className="text-[8px] md:text-[10px] text-gray-400 tracking-[0.3em] font-mono">
                DRONE TECH
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {[
              { label: "ARSENAL", id: "loja" },
              { label: "MANUTENÇÃO", id: "oficina" },
              { label: "ACADEMY", id: "academy" },
              { label: "SQUAD", id: "comunidade" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-5 py-2 text-xs xl:text-sm font-bold text-gray-400 hover:text-red-500 hover:bg-white/5 skew-x-[-15deg] transition-all border-r border-white/10 last:border-0"
              >
                <span className="skew-x-[15deg] block">{item.label}</span>
              </button>
            ))}
            <button
              onClick={() => scrollTo("contato")}
              className="ml-6 bg-red-600 hover:bg-red-700 text-white px-6 py-2 font-bold clip-button transition-all text-xs xl:text-sm"
            >
              FALE CONOSCO
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile/Tablet Menu Overlay */}
        <div
          className={`fixed inset-0 bg-black z-40 flex flex-col justify-center items-center transition-transform duration-300 lg:hidden ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ height: "100dvh" }}
        >
          <div className="flex flex-col gap-6 w-full px-10 overflow-y-auto max-h-full py-20">
            {["LOJA", "OFICINA", "ACADEMY", "SQUAD", "CONTATO"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-left text-2xl md:text-4xl font-bold hover:text-red-500 hover:pl-4 transition-all border-b border-white/10 pb-4"
              >
                {`// ${item}`}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden clip-angle bg-black">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/2050718/pexels-photo-2050718.jpeg?auto=compress&cs=tinysrgb&w=1260"
            alt="Drone Operator"
            className="w-full h-full object-cover opacity-40 grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
          <div className="cyber-grid absolute inset-0 opacity-20"></div>
          <div className="scanline"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16 md:mt-20">
          <div className="space-y-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-red-500 font-mono text-xs md:text-sm tracking-widest mb-2">
              <Shield size={16} />
              <span>DJI AUTHORIZED SERVICE CENTER</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.9] italic">
              DOMINE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-white">
                O CÉU
              </span>
            </h1>

            <p className="text-gray-400 text-base md:text-lg max-w-md border-l-4 border-red-600 pl-4 py-2">
              Vendas de alta performance, manutenção de precisão cirúrgica e
              formação de pilotos de elite.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollTo("loja")}
                className="bg-red-600 hover:bg-white hover:text-black text-white px-8 py-4 font-bold tracking-widest clip-button transition-all text-center"
              >
                INICIAR COMPRA
              </button>
              <button
                onClick={() => scrollTo("oficina")}
                className="border border-white/20 hover:border-red-500 hover:text-red-500 text-white px-8 py-4 font-bold tracking-widest clip-button transition-all text-center"
              >
                SOLICITAR REPARO
              </button>
            </div>
          </div>

          {/* Hero Stats / HUD Element */}
          <div className="hidden lg:flex flex-col justify-end items-end pb-20">
            <div className="bg-black/50 backdrop-blur border border-white/10 p-6 w-80 space-y-4 clip-button transform hover:scale-105 transition-transform">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-gray-400 text-xs font-mono">STATUS</span>
                <span className="text-green-500 text-xs font-mono font-bold animate-pulse">
                  ONLINE
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-xs font-mono">REPAROS</span>
                <span className="text-white font-bold font-mono">5,420</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-xs font-mono">PILOTOS</span>
                <span className="text-white font-bold font-mono">850+</span>
              </div>
              <div className="w-full bg-gray-800 h-1 mt-2">
                <div className="bg-red-600 h-1 w-[85%]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES (Diagtional Split) --- */}
      <section id="oficina" className="py-20 md:py-24 bg-[#0a0a0a] relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-red-600/30 pb-4">
            <h2 className="text-3xl md:text-5xl font-bold uppercase italic">
              Manutenção <span className="text-red-600">Tática</span>
            </h2>
            <div className="hidden md:block text-right">
              <p className="text-xs text-gray-500 font-mono">SECTOR: REPAIR</p>
              <p className="text-xs text-gray-500 font-mono">
                AUTH: DJI OFFICIAL
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Cpu,
                title: "Diagnóstico Lógico",
                desc: "Análise de logs de voo e sensores via software proprietário DJI.",
              },
              {
                icon: Zap,
                title: "Reparo de Hardware",
                desc: "Substituição de gimbals, braços e motores com peças OEM.",
              },
              {
                icon: Target,
                title: "Calibração Fina",
                desc: "Ajuste de IMU e Bússola para estabilidade absoluta.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-[#111] p-6 md:p-8 border-l-2 border-red-600/0 hover:border-red-600 transition-all hover:-translate-y-2 group"
              >
                <div className="mb-6 bg-white/5 w-16 h-16 flex items-center justify-center rounded-sm group-hover:bg-red-600 transition-colors">
                  <service.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold uppercase mb-2 group-hover:text-red-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 md:p-8 bg-red-600/5 border border-red-600/20 flex flex-col md:flex-row items-center justify-between gap-6 clip-button">
            <div className="flex items-center gap-4 text-center md:text-left">
              <Shield className="text-red-600 shrink-0" size={40} />
              <div>
                <h4 className="font-bold text-lg uppercase">
                  Garantia Blindada
                </h4>
                <p className="text-sm text-gray-400">
                  Todas as peças substituídas possuem garantia de 90 dias.
                </p>
              </div>
            </div>
            <button className="w-full md:w-auto bg-white text-black hover:bg-red-600 hover:text-white px-8 py-3 font-bold uppercase tracking-wider clip-button transition-colors">
              Agendar Diagnóstico
            </button>
          </div>
        </div>
      </section>

      {/* --- ARSENAL (Shop Carousel) --- */}
      <section
        id="loja"
        className="py-20 md:py-24 bg-[#050505] relative overflow-hidden"
      >
        {/* Diagonal Background Accent */}
        <div className="hidden md:block absolute top-0 right-0 w-2/3 h-full bg-[#080808] skew-x-[-20deg] transform translate-x-1/4 z-0 border-l border-white/5"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-6xl font-bold uppercase italic">
                Arsenal <span className="text-red-600">DJI</span>
              </h2>
              <p className="text-gray-500 font-mono mt-2 tracking-widest text-sm md:text-base">
                EQUIPAMENTO DE ELITE // PRONTA ENTREGA
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex gap-2">
              <button
                onClick={() => scrollCarousel("left")}
                className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-colors clip-button bg-[#111]"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-red-600 hover:border-red-600 transition-colors clip-button bg-[#111]"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* DRONE CAROUSEL */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollBehavior: "smooth" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {drones.map((drone, i) => (
              <div
                key={i}
                className="min-w-[300px] md:min-w-[380px] group relative h-[450px] bg-[#111] overflow-hidden border border-white/5 hover:border-red-600 transition-colors snap-start"
              >
                <div className="absolute top-4 left-4 z-20 bg-red-600 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                  {drone.type}
                </div>
                <img
                  src={drone.img}
                  alt={drone.model}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-2xl md:text-3xl font-bold uppercase italic text-white mb-1">
                    {drone.model}
                  </h3>
                  <div className="flex items-center gap-2 text-red-500 font-mono text-xs md:text-sm mb-4">
                    <Wifi size={14} />
                    <span>{drone.spec}</span>
                  </div>
                  <button
                    onClick={() => setSelectedDrone(drone)}
                    className="w-full border border-white/30 text-white py-3 font-bold uppercase hover:bg-red-600 hover:border-red-600 transition-colors text-sm tracking-widest flex items-center justify-center gap-2"
                  >
                    <Info size={16} /> Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ACADEMY & SQUAD (Dark Tech) --- */}
      <section
        id="academy"
        className="py-20 md:py-24 bg-[#0a0a0a] clip-angle-reverse relative"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Academy Text */}
            <div className="space-y-6 md:space-y-8">
              <div className="inline-block bg-red-600/10 border border-red-600/30 px-4 py-1 text-red-500 font-mono text-xs md:text-sm">
                TRAINING_MODULE_LOADED
              </div>
              <h2 className="text-4xl md:text-5xl font-bold uppercase italic leading-tight">
                Fix Now <br />
                <span
                  className="text-stroke text-transparent"
                  style={{ WebkitTextStroke: "1px #fff" }}
                >
                  Academy
                </span>
              </h2>
              <p className="text-gray-400 text-base md:text-lg">
                Do básico ao profissional. Aprenda com instrutores certificados
                pela ANAC e domine técnicas de filmagem, mapeamento e voo
                seguro.
              </p>

              <ul className="space-y-4">
                {courses.map((course, i) => (
                  <li
                    key={i}
                    onClick={() => setSelectedCourse(course)}
                    className="flex items-center gap-4 border-b border-white/5 pb-4 group cursor-pointer hover:bg-white/5 p-2 rounded transition-colors"
                  >
                    <span className="text-red-600 font-mono">0{i + 1}</span>
                    <span className="text-lg md:text-xl font-bold uppercase group-hover:text-red-500 transition-colors flex-1">
                      {course.title}
                    </span>
                    <ChevronRight className="text-gray-600 group-hover:text-white transition-colors" />
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedCourse(courses[0])} // Abre o primeiro curso como exemplo da grade
                className="text-white hover:text-red-500 font-bold uppercase tracking-widest flex items-center gap-2 transition-colors"
              >
                Ver Grade Completa <ChevronRight />
              </button>
            </div>

            {/* Squad CTA */}
            <div className="relative bg-[#151515] p-8 md:p-10 border border-white/10 group overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-600 rounded-bl-[100px] z-0 opacity-20 group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-red-600/10 p-3 rounded-full border border-red-600/20">
                    <Users size={32} className="text-red-500" />
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-2">
                  Comunidade Fix Now
                </h3>
                <p className="text-red-500 font-mono text-sm mb-6">
                  COMPROU, ENTROU
                </p>
                <p className="text-gray-300 italic mb-8 border-y border-white/10 py-4">
                  "Ao comprar seu equipamento ou serviço conosco, você
                  automaticamente ganha acesso vitalício à comunidade exclusiva
                  de pilotos."
                </p>

                <div className="flex justify-center gap-4 mb-8">
                  <div className="text-center px-4">
                    <span className="block text-xl md:text-2xl font-bold text-white">
                      800+
                    </span>
                    <span className="text-[10px] text-gray-500 uppercase">
                      Membros
                    </span>
                  </div>
                  <div className="text-center px-4 border-l border-white/10">
                    <span className="block text-xl md:text-2xl font-bold text-white">
                      VIP
                    </span>
                    <span className="text-[10px] text-gray-500 uppercase">
                      Acesso
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setShowCommunityModal(true)}
                  className="w-full bg-white text-black hover:bg-red-600 hover:text-white py-4 font-bold uppercase clip-button transition-colors"
                >
                  Saiba Mais
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER / CONTACT --- */}
      <section
        id="contato"
        className="bg-black pt-20 md:pt-24 pb-12 border-t-4 border-red-600"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Crosshair className="text-red-600" />
                <span className="text-2xl font-bold">FIX NOW</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Revendedor e Assistência Técnica Autorizada DJI. A excelência
                que seu voo exige.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold uppercase mb-6 border-l-2 border-red-600 pl-3">
                QG Principal
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex gap-3">
                  <MapPin className="text-red-600 shrink-0" size={18} />
                  Setor SIA Trecho 5 LT 1/5, Brasília/DF - CEP 71205-050
                </li>
                <li className="flex gap-3">
                  <Phone className="text-red-600 shrink-0" size={18} />
                  +55 11 99999-9999
                </li>
                <li className="flex gap-3">
                  <Mail className="text-red-600 shrink-0" size={18} />
                  suporte@fixnow.com.br
                </li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-bold uppercase mb-6 border-l-2 border-red-600 pl-3">
                Acesso Rápido
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {[
                  "Loja",
                  "Manutenção",
                  "Academy",
                  "Política de Privacidade",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-red-500 transition-colors"
                    >
                      → {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-white font-bold uppercase mb-6 border-l-2 border-red-600 pl-3">
                Siga o Squad
              </h4>
              <div className="flex gap-4">
                {[Instagram, Youtube, Facebook].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 bg-[#111] flex items-center justify-center text-white hover:bg-red-600 transition-colors clip-button"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-xs text-gray-600 font-mono space-y-2">
            <p>
              FIXNOW EQUIPAMENTOS E SERVIÇOS EM TECNOLOGIA DE DRONES E
              INFORMÁTICA LTDA
            </p>
            <p>
              CNPJ: 56.114.053/0001-98 • Setor SIA Trecho 5 LT 1/5, Brasília/DF,
              CEP 71205-050
            </p>
            <p>© 2024 FIXNOW TECH. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
