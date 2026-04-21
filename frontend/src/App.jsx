import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  Globe,
  Mail,
  Menu,
  Rocket,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react'
import SectionHeading from './components/SectionHeading'
import ProductCard from './components/ProductCard'
import BenefitCard from './components/BenefitCard'
import TestimonialCard from './components/TestimonialCard'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Sobre mi', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
]

const products = [
  {
    name: 'Kit Vision Pro',
    price: '89',
    description: 'Plantillas, guias y recursos para lanzar productos digitales con claridad.',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Mentoria Sprint 1:1',
    price: '129',
    description: 'Sesion intensiva para definir estrategia, oferta y embudo de conversion.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Pack Branding Minimal',
    price: '59',
    description: 'Recursos visuales premium para construir una marca personal memorable.',
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
  },
]

const benefits = [
  {
    icon: Rocket,
    title: 'Resultados rapidos',
    description: 'Estrategias accionables para pasar de idea a ventas en pocas semanas.',
  },
  {
    icon: ShieldCheck,
    title: 'Calidad garantizada',
    description: 'Cada producto esta pensado para ser util, claro y facil de implementar.',
  },
  {
    icon: Truck,
    title: 'Acceso inmediato',
    description: 'Compra y recibe tus recursos al instante en formato digital.',
  },
  {
    icon: Clock3,
    title: 'Ahorro de tiempo',
    description: 'Frameworks listos para aplicar sin perder horas en prueba y error.',
  },
]

const testimonials = [
  {
    name: 'Sofia R.',
    role: 'Creadora de contenido',
    quote:
      'En dos semanas ordene mi oferta y cerre mis primeras ventas digitales. Todo fue super claro.',
  },
  {
    name: 'Carlos M.',
    role: 'Consultor independiente',
    quote:
      'La mentoria me dio foco total. Ahora mi pagina convierte mejor y tengo un proceso escalable.',
  },
  {
    name: 'Valentina G.',
    role: 'Coach de bienestar',
    quote:
      'Me encanto la estetica y la practicidad del material. Se nota el nivel profesional de la marca.',
  },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hola@novabrand.co')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative overflow-x-clip bg-[#0f0f0f] text-zinc-100">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-8rem] right-[-6rem] h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />

      <header
        className={`sticky top-0 z-50 border-b border-white/5 transition-all duration-300 ${
          scrolled ? 'bg-zinc-950/80 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#inicio" className="text-lg font-semibold tracking-tight text-white">
            Nova Brand
          </a>

          <ul className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <a
              href="#productos"
              className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
            >
              Comprar ahora
              <ArrowRight size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex rounded-xl border border-zinc-700 p-2 text-zinc-200 transition hover:border-cyan-400/40 hover:text-cyan-200 md:hidden"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="border-t border-zinc-800 bg-zinc-950/95 px-5 py-4 md:hidden">
            <ul className="space-y-3 text-sm text-zinc-200">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-lg px-2 py-1.5 transition hover:bg-zinc-900"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-14 md:grid-cols-2 md:px-8 md:pt-24">
          <div className="animate-fade-up flex flex-col justify-center">
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
              <BadgeCheck size={14} />
              Marca personal premium
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
              Convierte tu experiencia en productos que se venden solos.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300">
              Recursos y servicios digitales para emprendedores que quieren una marca elegante,
              minimalista y enfocada en conversion.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
              >
                Ver productos
              </a>
              <a
                href="#sobre-mi"
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-zinc-500"
              >
                Explorar
              </a>
            </div>
          </div>

          <div className="animate-fade-in-delayed relative">
            <div className="absolute inset-0 rounded-[2rem] bg-cyan-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/70 p-3 shadow-2xl shadow-black/40 backdrop-blur-md">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
                alt="Emprendedor trabajando en su marca personal"
                className="h-[26rem] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </section>

        <section id="productos" className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Productos"
            title="Herramientas para elevar tu marca y aumentar ventas"
            description="Seleccion de productos digitales disenados para acelerar resultados sin sacrificar estilo ni claridad."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        <section id="sobre-mi" className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:px-8">
          <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 p-3">
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80"
              alt="Fundador de la marca personal"
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
          <div className="self-center">
            <SectionHeading
              eyebrow="Sobre mi"
              title="Construyo productos claros, utiles y listos para vender"
              description="Soy Bryan, emprendedor digital. Mi enfoque combina estrategia, diseno minimalista y ejecucion para ayudarte a crear una marca personal fuerte, confiable y rentable."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
                <p className="text-sm text-zinc-300">Clientes ayudados</p>
                <p className="mt-1 text-2xl font-semibold text-white">+320</p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
                <p className="text-sm text-zinc-300">Valor principal</p>
                <p className="mt-1 text-2xl font-semibold text-white">Transparencia</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Beneficios"
            title="Todo lo que necesitas para vender con confianza"
            description="Metodologia, diseno y experiencia pensados para que tomes accion con rapidez."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} benefit={benefit} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8">
          <SectionHeading
            eyebrow="Testimonios"
            title="La comunidad ya esta escalando sus resultados"
            description="Historias reales de creadores y consultores que transformaron su forma de vender."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 md:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-cyan-500/20 via-zinc-900 to-zinc-900 p-8 md:p-12">
            <div className="absolute -right-8 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-2xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Comienza hoy</p>
                <h3 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
                  Tu proximo producto puede estar vendiendo esta semana.
                </h3>
              </div>
              <a
                href="#productos"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-7 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
              >
                Comprar ahora
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contacto" className="border-t border-zinc-800/70 bg-zinc-950/80">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 md:grid-cols-3 md:px-8">
          <div>
            <h4 className="text-xl font-semibold text-white">Nova Brand</h4>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Diseno, estrategia y productos digitales para una marca personal rentable y elegante.
            </p>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">Enlaces utiles</h5>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-cyan-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">Contacto</h5>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/80 px-4 py-2 text-sm text-zinc-200 transition hover:border-cyan-300/40"
            >
              <Mail size={15} />
              hola@novabrand.co
            </button>
            <p className="mt-2 text-xs text-cyan-300">{copied ? 'Email copiado' : 'Haz clic para copiar el email'}</p>

            <div className="mt-5 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-zinc-700 p-2 text-zinc-300 transition hover:border-cyan-300/50 hover:text-cyan-200"
                aria-label="Instagram"
              >
                <Globe size={16} />
              </a>
              <a
                href="mailto:hola@novabrand.co"
                className="rounded-xl border border-zinc-700 p-2 text-zinc-300 transition hover:border-cyan-300/50 hover:text-cyan-200"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-800/80 py-4 text-center text-xs text-zinc-500">
          Copyright {new Date().getFullYear()} Nova Brand. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}

export default App
