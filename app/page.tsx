"use client";
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Brain, 
  Zap, 
  Eye, 
  PlayCircle
} from 'lucide-react';

// --- COMPONENTES UI REUTILIZABLES ---

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  dark?: boolean;
}

const SectionTitle = ({ title, subtitle, dark = false }: SectionTitleProps) => (
  <div className="mb-8 md:mb-12 text-center max-w-2xl mx-auto px-4">
    <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 ${dark ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg ${dark ? 'text-slate-400' : 'text-slate-600'} font-medium`}>
        {subtitle}
      </p>
    )}
    <div className={`h-1 w-20 mx-auto mt-4 rounded-full ${dark ? 'bg-purple-500' : 'bg-indigo-600'}`}></div>
  </div>
);

interface AdPlaceholderProps {
  label?: string;
  className?: string;
}

const AdPlaceholder = ({ label = "Publicidad", className = "" }: AdPlaceholderProps) => (
  <div className={`bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-400 text-xs uppercase tracking-widest min-h-[250px] w-full rounded-lg overflow-hidden ${className}`}>
    <span className="mb-2">Espacio Patrocinado</span>
    <div className="w-8 h-8 rounded-full border-2 border-slate-300 border-dashed animate-spin-slow"></div>
  </div>
);

interface ArticleCardProps {
  image: string;
  category: string;
  title: string;
  readTime: string;
  size?: 'normal' | 'large';
  dark?: boolean;
}

const ArticleCard = ({ image, category, title, readTime, size = "normal", dark = false }: ArticleCardProps) => {
  return (
    <article className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl ${dark ? 'bg-slate-800' : 'bg-white'}`}>
      <div className={`relative overflow-hidden ${size === 'large' ? 'aspect-[4/3] md:aspect-[16/9]' : 'aspect-[4/3]'}`}>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        
        {/* Categoría Badge */}
        <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
          {category}
        </span>
      </div>

      <div className="p-5 relative">
        <h3 className={`font-bold leading-tight mb-2 group-hover:text-indigo-500 transition-colors ${
          size === 'large' ? 'text-2xl md:text-3xl' : 'text-xl'
        } ${dark ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h3>
        <div className="flex items-center text-xs font-medium text-slate-500 mt-3">
          <span className="flex items-center">
            <Zap size={14} className="mr-1 text-yellow-500" />
            {readTime} lectura
          </span>
        </div>
      </div>
    </article>
  );
};

interface MysteryCardProps {
  title: string;
  desc: string;
  image: string;
}

const MysteryCard = ({ title, desc, image }: MysteryCardProps) => (
  <div className="flex flex-col md:flex-row gap-6 items-center group cursor-pointer border-b border-slate-800 pb-8 last:border-0 last:pb-0">
    <div className="w-full md:w-5/12 overflow-hidden rounded-lg aspect-video relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" 
      />
      <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors"></div>
    </div>
    <div className="w-full md:w-7/12">
      <h3 className="text-xl md:text-2xl font-bold text-slate-100 mb-3 group-hover:text-purple-400 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 leading-relaxed mb-4 line-clamp-3">
        {desc}
      </p>
      <span className="text-purple-400 text-sm font-bold flex items-center group-hover:translate-x-2 transition-transform">
        INVESTIGAR <ChevronRight size={16} className="ml-1" />
      </span>
    </div>
  </div>
);

// --- APP PRINCIPAL ---

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Efecto para el navbar sticky con cambio de estilo
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* 1. HEADER / NAV */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Brain size={24} />
            </div>
            <span className={`text-2xl font-black tracking-tighter ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
              CURIOSA<span className="text-indigo-600">MENTE</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Psicología', 'Misterios', 'Ciencia', 'Test'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className={`text-sm font-bold uppercase tracking-wide hover:text-indigo-500 transition-colors ${scrolled ? 'text-slate-700' : 'text-white/90'}`}
              >
                {item}
              </a>
            ))}
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full font-bold text-sm transition-transform hover:scale-105 shadow-lg flex items-center gap-2">
              Suscríbete <ChevronRight size={16} />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-800 bg-white p-2 rounded-md shadow-sm">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-slate-100 p-4 shadow-xl flex flex-col gap-4 md:hidden animate-in slide-in-from-top-5">
            {['Psicología', 'Misterios', 'Ciencia', 'Test'].map((item) => (
              <a key={item} href="#" className="text-lg font-bold text-slate-800 py-2 border-b border-slate-100">
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* 🔥 2. HERO SECTION (Objetivo: Impacto Visual + Clic en <5s) */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Dinámico */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2874&auto=format&fit=crop" 
            alt="Fondo abstracto mente" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-50" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center mt-16">
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/20 backdrop-blur-sm border border-indigo-400/30 text-indigo-100 text-sm font-bold uppercase tracking-widest mb-6 animate-pulse">
            Descubre lo oculto
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-6 drop-shadow-xl">
            Tu mente es un <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Universo Extraño
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Descifra los secretos de la psicología humana y los misterios del mundo que nadie se atrevió a explicarte en la escuela.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-bold py-4 px-10 rounded-full transition-all shadow-[0_0_20px_rgba(79,70,229,0.5)] hover:shadow-[0_0_30px_rgba(79,70,229,0.7)] hover:-translate-y-1 flex items-center justify-center gap-2">
              <PlayCircle size={24} />
              Explorar Ahora
            </button>
            <button className="w-full md:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-lg font-bold py-4 px-10 rounded-full transition-all">
              Tendencias Semanales
            </button>
          </div>
        </div>
      </section>

      {/* 🟡 3. TENDENCIAS AHORA (Bento Grid - Alto CTR) */}
      <section className="py-16 md:py-24 px-4 bg-slate-50 -mt-20 relative z-20 rounded-t-[3rem]">
        <div className="container mx-auto">
          <SectionTitle 
            title="Tendencias Virales" 
            subtitle="Lo que todo el mundo está leyendo ahora mismo." 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Artículo Destacado (Grande) */}
            <div className="md:col-span-2">
              <ArticleCard 
                size="large"
                category="Fenómeno Social"
                title="El Efecto Mandela: ¿Por qué millones recuerdan un pasado que nunca existió?"
                readTime="4 min"
                image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
              />
            </div>

            {/* Artículos Secundarios */}
            <ArticleCard 
              category="Psicología"
              title="7 Micro-gestos que delatan a un mentiroso al instante"
              readTime="3 min"
              image="https://images.unsplash.com/photo-1576670158605-ba6a053c155d?q=80&w=2000&auto=format&fit=crop"
            />
            
            <ArticleCard 
              category="Misterio"
              title="El zumbido de Taos: El sonido que enloquece al 2% de la población"
              readTime="5 min"
              image="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2074&auto=format&fit=crop"
            />

            {/* Espacio AdSense Disfrazado (Mejora RPM) */}
            <div className="md:col-span-1">
               <AdPlaceholder className="h-full min-h-[300px]" label="Anuncio Destacado" />
            </div>

            <ArticleCard 
              category="Ciencia Rara"
              title="¿Por qué sentimos que nos caemos justo antes de dormir?"
              readTime="2 min"
              image="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=1888&auto=format&fit=crop"
            />
          </div>
        </div>
      </section>

      {/* 🧠 4. PSICOLOGÍA POPULAR (Retención & Relatabilidad) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-yellow-400 p-2 rounded-lg text-slate-900">
              <Eye size={24} />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">Tu Mente Explicada</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "¿Por qué te enamoras de quien no te conviene?", img: "https://images.unsplash.com/photo-1518105570919-e342af1a2961?q=80&w=1000" },
              { t: "La razón científica de tu procrastinación (no es pereza)", img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1000" },
              { t: "Déjà Vu: ¿Error en la matrix o fallo cerebral?", img: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1000" },
              { t: "Introvertidos vs. Tímidos: No es lo mismo", img: "https://images.unsplash.com/photo-1485217988980-11786ced9454?q=80&w=1000" }
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="overflow-hidden rounded-xl mb-3 aspect-square relative">
                  <img src={item.img} alt={item.t} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold px-2 py-1 rounded">
                    Psico
                  </div>
                </div>
                <h3 className="font-bold text-lg leading-snug group-hover:text-indigo-600 transition-colors">
                  {item.t}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 👁️‍🗨️ 5. MISTERIOS & DARK MODE (Enganche Emocional) */}
      <section className="py-20 bg-slate-900 text-slate-100 relative overflow-hidden">
        {/* Decoración de fondo */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-900/20 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <SectionTitle 
            title="Archivos Clasificados" 
            subtitle="Historias que te mantendrán despierto esta noche." 
            dark={true}
          />

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Lista Principal */}
            <div className="lg:w-2/3 space-y-8">
              <MysteryCard 
                title="El Incidente del Paso Dyatlov: La teoría final"
                desc="Nueve excursionistas murieron en los Urales bajo circunstancias aterradoras. Sus tiendas fueron rasgadas desde adentro. ¿Qué vieron en la oscuridad?"
                image="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070"
              />
              <MysteryCard 
                title="La señal 'Wow!': 72 segundos que cambiaron la astronomía"
                desc="En 1977, un radiotelescopio captó una señal tan fuerte y única que el astrónomo solo pudo escribir 'Wow!' al margen. Nunca se repitió."
                image="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2111"
              />
              <MysteryCard 
                title="Ooparts: Objetos fuera de su tiempo"
                desc="Martillos incrustados en rocas de millones de años y mapas imposibles. La arqueología prohibida que la ciencia ignora."
                image="https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?q=80&w=2000"
              />
            </div>

            {/* Sidebar AdSense + Top Leídos */}
            <div className="lg:w-1/3 space-y-8">
              <AdPlaceholder label="Publicidad Premium" className="h-[300px]" />
              
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h4 className="text-purple-400 font-bold uppercase tracking-wider text-sm mb-4">Más Leído en Misterio</h4>
                <ul className="space-y-4">
                  {[1, 2, 3, 4].map((n) => (
                    <li key={n} className="flex gap-3 items-start group cursor-pointer">
                      <span className="text-4xl font-black text-slate-700 group-hover:text-slate-600 transition-colors">{n}</span>
                      <p className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors pt-1">
                        Expedientes desclasificados de la CIA sobre visión remota.
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🟣 6. CURIOSIDADES RÁPIDAS (Scroll Infinito / Navegación) */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold mb-6 text-slate-800 flex items-center">
            <span className="w-2 h-8 bg-indigo-600 rounded-full mr-3"></span>
            Snacks de Conocimiento
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {['Paradojas', 'Espacio', 'Océanos', 'Historia', 'Cerebro', 'Futuro'].map((tag) => (
              <a key={tag} href="#" className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md border border-slate-100 text-center transition-all hover:-translate-y-1">
                <div className="text-indigo-600 font-bold mb-1"># {tag}</div>
                <div className="text-xs text-slate-500">12 artículos</div>
              </a>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
             {/* Simulación de artículos cortos */}
             {[1, 2, 3].map(i => (
               <div key={i} className="flex gap-4 items-center bg-white p-3 rounded-lg border border-slate-100 hover:border-indigo-100 cursor-pointer">
                  <div className="w-16 h-16 bg-slate-200 rounded-md flex-shrink-0 overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-${1550000000000 + i}?w=100&h=100&fit=crop`} alt="Curiosidad" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-700 leading-tight">¿Sabías que los pulpos tienen tres corazones?</h4>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 🧲 7. BLOQUE FINAL DE ENGANCHE (Evitar Rebote) */}
      <section className="py-20 bg-indigo-900 text-white text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black mb-6">¿Te vas sin saber la verdad?</h2>
          <p className="text-indigo-200 text-lg mb-8">
            Hay 3 artículos más seleccionados específicamente para tu perfil de curiosidad.
          </p>
          <button className="bg-yellow-400 hover:bg-yellow-300 text-indigo-900 font-black text-xl py-4 px-12 rounded-full shadow-xl transition-transform hover:scale-105">
            SORPRÉNDEME
          </button>
          <p className="mt-6 text-sm text-indigo-300">
            Únete a 1.2M de mentes curiosas
          </p>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="bg-slate-950 text-slate-500 py-10 px-4 text-center text-sm border-t border-slate-900">
        <div className="flex justify-center gap-6 mb-6 font-semibold">
          <a href="#" className="hover:text-white">Sobre Nosotros</a>
          <a href="#" className="hover:text-white">Publicidad</a>
          <a href="#" className="hover:text-white">Privacidad</a>
        </div>
        <p>&copy; 2024 CuriosaMente Media. Diseñado para mentes inquietas.</p>
      </footer>
    </div>
  );
}