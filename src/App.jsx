import React, { useState } from 'react';
import {
  Check,
  TrendingUp,
  MapPin,
  Zap,
  BarChart3,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Database,
  Globe,
  Target,
  Filter,
  Layers,
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';

const LandingPage = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-yellow-500/30 selection:text-yellow-200">

      {/* Background Grid Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-yellow-500 opacity-10 blur-[100px]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center text-slate-950 font-bold font-mono">M</div>
            <span className="font-mono text-sm tracking-wider font-bold text-white">MAQ_SEO</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => scrollToSection('strategy')} className="hover:text-white transition-colors">Estrategia</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-white transition-colors">Planes</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors">FAQ</button>
          </div>
          <button
            onClick={() => scrollToSection('pricing')}
            className="bg-white text-slate-950 px-4 py-2 rounded text-sm font-bold hover:bg-slate-200 transition-colors font-mono"
          >
            Ver Precios
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 text-xs font-mono mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            SEO ESPECIALIZADO EN MAQUINARIA PESADA
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Domina Google.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Alquila más máquinas.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Dejamos de lado las métricas vanidosas. Nos enfocamos en posicionar tu flota de montacargas frente a jefes de logística y gerentes de planta listos para alquilar.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('pricing')}
              className="w-full sm:w-auto px-8 py-4 bg-yellow-500 text-slate-950 font-bold rounded hover:bg-yellow-400 transition-all flex items-center justify-center gap-2 font-mono group"
            >
              Elegir Plan de Ataque
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('strategy')}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-white/10 text-white rounded hover:bg-slate-800 transition-all font-mono"
            >
              Cómo funciona
            </button>
          </div>
        </div>
      </header>

      {/* Stats/Philosophy Grid */}
      <section id="strategy" className="relative z-10 py-20 px-6 border-y border-white/5 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl border border-white/10 bg-slate-950/50 backdrop-blur-sm hover:border-yellow-500/30 transition-colors group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-slate-950 transition-colors">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-mono">Geolocalización Industrial</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                No disparamos al aire. Atacamos quirúrgicamente nodos logísticos clave (Lurín, Callao, Ventanilla) donde la urgencia de alquiler es real, capturando demanda B2B cualificada cerca a sus operaciones.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-slate-950/50 backdrop-blur-sm hover:border-yellow-500/30 transition-colors group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-slate-950 transition-colors">
                <Filter className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-mono">Filtro por Especificación</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                El que busca "montacargas de 3 toneladas" ya tiene la carga lista. Priorizamos keywords técnicas (capacidad, tipo de motor) que denotan necesidad operativa inmediata, eliminando el tráfico basura.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-slate-950/50 backdrop-blur-sm hover:border-yellow-500/30 transition-colors group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-slate-950 transition-colors">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-mono">Estrategia Escalonada</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Invertimos la pirámide SEO. Primero dominamos las búsquedas fáciles y rentables (Plan 1) para financiar la batalla por las keywords masivas y competitivas (Plan 3). Crecimiento lógico y financiado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Planes de Posicionamiento</h2>
            <p className="text-slate-400">Escoge tu nivel de agresividad comercial.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">

            {/* PLAN 1 */}
            <PricingCard
              title="Tracción Local y Técnica"
              subtitle="Low Hanging Fruit"
              priceMonthly="108"
              priceAnnual="1,300"
              timeline="3 a 4 meses"
              icon={<MapPin className="w-5 h-5 text-slate-400" />}
              features={[
                "Estrategia de cola larga (Long Tail)",
                "Foco en distritos periféricos",
                "Tráfico de altísima intención",
                "Reporte mensual de posiciones"
              ]}
              keywords={[
                {
                  cat: "Hiper-Locales Lima (Distritos)",
                  list: [
                    "Alquiler de montacargas en Puente Piedra",
                    "Alquiler de montacargas en Ventanilla",
                    "Alquiler de montacargas San Juan de Lurigancho",
                    "Alquiler de montacargas en Chorrillos",
                    "Alquiler de montacargas Huachipa"
                  ]
                },
                {
                  cat: "Capacidad y Tipo (Técnicas)",
                  list: [
                    "Alquiler de montacargas de 2.5 toneladas",
                    "Alquiler de montacargas de 5 toneladas",
                    "Alquiler de montacargas de 7 toneladas",
                    "Alquiler de montacargas de 10 toneladas",
                    "Alquiler de montacargas todo terreno",
                    "Alquiler de transpaletas electricas"
                  ]
                }
              ]}
              color="border-slate-700"
              btnColor="bg-slate-800 hover:bg-slate-700"
            />

            {/* PLAN 2 */}
            <PricingCard
              title="Expansión Industrial"
              subtitle="Mid-Range Growth"
              priceMonthly="208"
              priceAnnual="2,500"
              timeline="5 a 6 meses"
              isPopular={true}
              icon={<Database className="w-5 h-5 text-yellow-500" />}
              features={[
                "Incluye todo el Plan 1",
                "Zonas industriales competitivas",
                "Expansión a Provincias Principales",
                "Keywords de Precios y Cotizaciones"
              ]}
              keywords={[
                {
                  cat: "Zonas Industriales Calientes",
                  list: [
                    "Alquiler de montacargas en Lurín",
                    "Alquiler de montacargas Villa El Salvador",
                    "Alquiler de montacargas Ate Vitarte",
                    "Alquiler de montacargas Callao",
                    "Alquiler de montacargas Cercado de Lima"
                  ]
                },
                {
                  cat: "Provincias (Ciudades Principales)",
                  list: [
                    "Alquiler de montacargas Arequipa",
                    "Alquiler de montacargas Trujillo",
                    "Alquiler de montacargas Piura",
                    "Alquiler de montacargas Chiclayo",
                    "Alquiler de montacargas Huancayo",
                    "Alquiler de montacargas Cusco",
                    "Alquiler de montacargas Ica",
                    "Alquiler de montacargas Talara",
                    "Alquiler de montacargas Cajamarca"
                  ]
                },
                {
                  cat: "Transaccionales (Cierre)",
                  list: [
                    "Precio alquiler de montacargas Lima",
                    "Costo alquiler de montacargas por hora",
                    "Alquiler de montacargas por día",
                    "Cotización alquiler de montacargas"
                  ]
                }
              ]}
              color="border-yellow-500"
              btnColor="bg-yellow-500 hover:bg-yellow-400 text-slate-950"
            />

            {/* PLAN 3 */}
            <PricingCard
              title="Dominio de Mercado"
              subtitle="High Competition"
              priceMonthly="458"
              priceAnnual="5,500"
              timeline="8 a 12 meses"
              icon={<Globe className="w-5 h-5 text-slate-400" />}
              features={[
                "Dominio Total (Plan 1 + 2)",
                "Keywords Semilla (Genéricas)",
                "Competencia contra Directorios",
                "Estrategia Corporativa Nacional"
              ]}
              keywords={[
                {
                  cat: "La Principal (Genérica)",
                  list: ["Alquiler de montacargas"]
                },
                {
                  cat: "Corporativas",
                  list: ["Empresa de alquiler de montacargas en Perú"]
                },
                {
                  cat: "Variantes de Volumen Alto",
                  list: [
                    "Alquiler montacargas Lima",
                    "Servicio de montacargas precios",
                    "Alquiler de montacargas de 3 toneladas",
                    "Alquiler de montacargas eléctrico",
                    "Alquiler de montacargas a gas",
                    "Alquiler de montacargas diesel",
                    "Alquiler de apiladores eléctricos",
                    "Alquiler de montacargas por mes"
                  ]
                }
              ]}
              color="border-slate-700"
              btnColor="bg-white text-slate-950 hover:bg-slate-200"
            />

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 py-24 px-6 bg-slate-900/30 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Estrategia y Análisis de Mercado</h2>
            <p className="text-slate-400">Entiende por qué estructuramos el posicionamiento de esta manera.</p>
          </div>

          <div className="space-y-4">
            <FAQItem
              question="¿Cuál es la diferencia estratégica y el potencial de cada Plan?"
              answer={
                <div className="space-y-4">
                  <p>Hemos diseñado cada plan para cumplir un objetivo comercial específico. No hay planes "peores", solo diferentes velocidades y alcances:</p>
                  <ul className="space-y-3">
                    <li className="bg-slate-950/50 p-3 rounded border-l-2 border-slate-500">
                      <strong className="text-white block mb-1">Plan 1: Facilidad y Velocidad</strong>
                      <span className="text-sm">Ideal para flujo de caja rápido. Ataca la "fruta baja": palabras clave con menos competencia pero altísima intención de compra. Es la forma más rápida de empezar a recibir llamadas.</span>
                    </li>
                    <li className="bg-slate-950/50 p-3 rounded border-l-2 border-yellow-500">
                      <strong className="text-yellow-500 block mb-1">Plan 2: Mayor Alcance</strong>
                      <span className="text-sm">Expansión pura. Te coloca en las zonas industriales más calientes y en provincias clave. Es el equilibrio perfecto para escalar operaciones sin el costo de una campaña nacional masiva.</span>
                    </li>
                    <li className="bg-slate-950/50 p-3 rounded border-l-2 border-white">
                      <strong className="text-white block mb-1">Plan 3: El Mejor (Dominio Total)</strong>
                      <span className="text-sm">La estrategia definitiva. Abarca TODO (Plan 1 + 2 + Keywords Genéricas). Toma más tiempo (8-12 meses) porque compite contra gigantes, pero el objetivo es convertirte en la autoridad indiscutible del mercado peruano.</span>
                    </li>
                  </ul>
                </div>
              }
            />

            <FAQItem
              question="¿Por qué el Plan 3 toma de 8 a 12 meses?"
              answer={
                <div className="space-y-4">
                  <p>En el Plan 3 competimos contra directorios masivos (OLX, Mercado Libre) y las empresas más grandes del país. Ganar Autoridad de Dominio (DA) toma tiempo.</p>
                  <ul className="list-disc pl-5 space-y-2 text-slate-300">
                    <li><span className="text-white font-mono font-bold">Mes 1-3:</span> Indexación técnica. Aparecerás en página 4 o 5.</li>
                    <li><span className="text-white font-mono font-bold">Mes 4-7:</span> Subida gradual a página 2 o 3 mientras las keywords del Plan 1 ganan tráfico.</li>
                    <li><span className="text-white font-mono font-bold">Mes 8-12:</span> Entrada al Top 10 (Página 1) peleando con los líderes.</li>
                  </ul>
                </div>
              }
            />

            <FAQItem
              question="¿Cuál es la ventaja del Plan 1 (Tracción Local)?"
              answer={
                <div className="space-y-2">
                  <p>Este plan ataca lo que llamamos "Low Hanging Fruit" (Fruta baja). Son palabras clave con menor dificultad SEO pero <strong className="text-white">altísima intención de compra</strong>.</p>
                  <p>Es mucho más fácil y rápido ser el #1 en "Alquiler de montacargas de 3 toneladas en Lurín" que en "Montacargas". Resultados visibles en solo 3-4 meses.</p>
                </div>
              }
            />

            <FAQItem
              question="¿Qué plan me recomiendan?"
              answer={
                <div className="space-y-4">
                  <div className="p-4 bg-slate-950/50 border-l-2 border-yellow-500 rounded-r">
                    <p className="font-bold text-white mb-1">Para PYMES Industriales:</p>
                    <p>El <strong className="text-yellow-500">Plan 2</strong> es el más equilibrado costo/beneficio. Cubre zonas clave y provincias sin el costo de la competencia nacional masiva.</p>
                  </div>
                  <div className="p-4 bg-slate-950/50 border-l-2 border-slate-500 rounded-r">
                    <p className="font-bold text-white mb-1">Para Líderes de Mercado:</p>
                    <p>Si buscas dominar a nivel nacional frente a grandes corporaciones, el <strong className="text-white">Plan 3</strong> es obligatorio.</p>
                  </div>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* Tech Specs Footer */}
      <footer className="relative z-10 bg-slate-950 border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-800 rounded flex items-center justify-center text-yellow-500 font-bold font-mono text-xs">M</div>
            <span className="font-mono text-xs text-slate-500">MAQ_SEO &copy; 2026</span>
          </div>
          <p className="text-xs text-slate-600 font-mono">
            Resultados estimados basados en dificultad actual de SERP.
          </p>
        </div>
      </footer>
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-lg bg-slate-950/50 overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-bold text-white pr-8">{question}</span>
        {isOpen ? <Minus className="w-5 h-5 text-yellow-500 shrink-0" /> : <Plus className="w-5 h-5 text-slate-500 shrink-0" />}
      </button>

      <div className={`px-6 transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
        <div className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
          {answer}
        </div>
      </div>
    </div>
  );
};

const PricingCard = ({ title, subtitle, priceMonthly, priceAnnual, timeline, features, keywords, isPopular, color, btnColor, icon }) => {
  const [showKeywords, setShowKeywords] = useState(false);

  return (
    <div className={`relative flex flex-col p-8 rounded-2xl bg-slate-900/50 backdrop-blur-xl border ${color} ${isPopular ? 'shadow-[0_0_40px_-10px_rgba(234,179,8,0.2)]' : ''} transition-all duration-300`}>

      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full font-mono uppercase tracking-wide z-20">
          Recomendado
        </div>
      )}

      <div className="mb-6 flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
          <p className="text-slate-400 text-sm font-mono">{subtitle}</p>
        </div>
        <div className={`p-2 rounded-lg bg-slate-950 border border-white/5`}>
          {icon}
        </div>
      </div>

      <div className="mb-6 pb-6 border-b border-white/5">
        <div className="flex items-baseline gap-1">
          <span className="text-sm text-slate-400">S/</span>
          <span className="text-4xl font-bold text-white font-mono tracking-tighter">{priceMonthly}</span>
          <span className="text-sm text-slate-400">/mes</span>
        </div>
        <p className="text-xs text-slate-500 mt-2 font-mono">
          Facturado anual: S/ {priceAnnual}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-mono text-yellow-500 bg-yellow-500/10 px-3 py-2 rounded border border-yellow-500/20">
          <TrendingUp className="w-3 h-3" />
          Resultados: {timeline}
        </div>
      </div>

      <div className="flex-grow space-y-4 mb-8">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
            <span className="text-sm text-slate-300">{feature}</span>
          </div>
        ))}
      </div>

      <div>
        <button
          onClick={() => setShowKeywords(!showKeywords)}
          className={`w-full flex items-center justify-between text-xs font-mono transition-colors py-3 border-t border-white/5 ${showKeywords ? 'text-yellow-500' : 'text-slate-500 hover:text-white'}`}
        >
          <span className="font-bold tracking-wider text-left">
            {showKeywords ? 'OCULTAR KEYWORDS' : `Ver palabras clave que incluyen (${keywords.reduce((acc, curr) => acc + curr.list.length, 0)})`}
          </span>
          {showKeywords ? <ChevronUp className="w-3 h-3 shrink-0" /> : <ChevronDown className="w-3 h-3 shrink-0" />}
        </button>

        {showKeywords && (
          <div className="mt-2 space-y-4 bg-slate-950/80 p-4 rounded-lg border border-white/10 animate-in fade-in slide-in-from-top-2 max-h-[400px] overflow-y-auto custom-scrollbar">
            {keywords.map((group, idx) => (
              <div key={idx} className="border-b border-white/5 last:border-0 pb-3 last:pb-0">
                <p className="text-[10px] uppercase font-bold text-yellow-500/80 mb-2 tracking-wider flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-yellow-500"></span>
                  {group.cat}
                </p>
                <div className="flex flex-col gap-1.5">
                  {group.list.map((kw, kIdx) => (
                    <div key={kIdx} className="text-[11px] text-slate-300 font-mono bg-slate-900/50 px-2 py-1.5 rounded border-l-2 border-slate-700 hover:border-yellow-500 transition-colors">
                      {kw}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-2 text-[10px] text-slate-500 italic text-center">
              * Lista completa según plan
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default LandingPage;
