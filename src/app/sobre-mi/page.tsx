import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sobre Mí",
  description:
    "Conoce la historia de Jesús López: de trabajo de campo a especialista en transformación masculina, autor y barbero. Una historia de responsabilidad, disciplina y fe.",
  alternates: { canonical: "/sobre-mi" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://jesuslopez.com" },
    { "@type": "ListItem", position: 2, name: "Sobre Mí", item: "https://jesuslopez.com/sobre-mi" },
  ],
};

const values = [
  { title: "Responsabilidad", description: "Antes de buscar el éxito, debes asumir la responsabilidad total de tu vida." },
  { title: "Disciplina", description: "La disciplina construida día a día es lo que separa al hombre que quiere del que logra." },
  { title: "Fe", description: "La fe te da dirección cuando la mente dice que no es posible." },
  { title: "Acción", description: "El conocimiento sin acción es entretenimiento. El cambio vive en el hacer." },
];

function Capitulo({
  numero,
  titulo,
  children,
}: Readonly<{ numero: string; titulo: string; children: React.ReactNode }>) {
  return (
    <div>
      <div className="flex items-center gap-4 text-[#C9A227] text-sm font-medium uppercase tracking-widest mb-4">
        <span>{numero}</span>
        <span className="w-10 h-px bg-[#C9A227]" />
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">{titulo}</h2>
      <div className="space-y-5 text-[#a3a3a3] text-lg leading-relaxed">{children}</div>
    </div>
  );
}

function Foto({
  src,
  alt,
  pie,
  width,
  height,
}: Readonly<{ src: string; alt: string; pie: string; width: number; height: number }>) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="w-full h-auto rounded-2xl border border-[#2a2a2a]"
      />
      <figcaption className="mt-3 text-center text-sm text-[#a3a3a3]">{pie}</figcaption>
    </figure>
  );
}

function Comparacion({
  src,
  alt,
  etiqueta,
  pie,
  forma,
  hoy = false,
}: Readonly<{ src: string; alt: string; etiqueta: string; pie: string; forma: string; hoy?: boolean }>) {
  return (
    <figure>
      <div
        className={`relative ${forma} rounded-2xl overflow-hidden border ${
          hoy ? "border-[#C9A227]/60" : "border-[#2a2a2a]"
        }`}
      >
        <Image src={src} alt={alt} fill sizes="(min-width: 640px) 520px, 100vw" className="object-cover" />
      </div>
      <figcaption className="mt-3 text-center">
        <span
          className={`block text-sm font-bold uppercase tracking-widest ${
            hoy ? "text-[#C9A227]" : "text-white"
          }`}
        >
          {etiqueta}
        </span>
        <span className="block mt-1 text-sm text-[#a3a3a3]">{pie}</span>
      </figcaption>
    </figure>
  );
}

export default function SobreMiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-grid relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/5 blur-3xl pointer-events-none" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-sm text-[#6b7280] mb-8">
              <Link href="/" className="hover:text-[#C9A227] transition-colors">Inicio</Link>
              <span>/</span>
              <span className="text-white">Sobre Mí</span>
            </nav>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-[#C9A227] text-sm font-medium uppercase tracking-widest mb-6">
                  <span className="w-8 h-px bg-[#C9A227]" />
                  Mi Historia
                </div>
                <h1 className="text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
                  Jesús
                  <br />
                  <span className="text-gold-gradient">López</span>
                </h1>
                <p className="text-white text-xl mb-4">Barbero, autor y mentor.</p>
                <p className="text-[#a3a3a3] text-lg leading-relaxed">
                  Especialista en transformación masculina. Una historia de
                  responsabilidad, disciplina y fe que hoy inspira a hombres a
                  construir su mejor versión.
                </p>
                <a
                  href="#cambio"
                  className="inline-block mt-8 px-7 py-3 bg-[#C9A227] text-black font-bold rounded-full hover:bg-[#F5D16A] transition-colors"
                >
                  Mira el cambio
                </a>
              </div>

              <figure className="w-full max-w-md mx-auto order-first lg:order-last">
                <Image
                  src="/sobre-mi/retrato.jpg"
                  alt="Jesús López sonriendo dentro de su barbería móvil"
                  width={1280}
                  height={1600}
                  sizes="(min-width: 480px) 448px, 100vw"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-auto rounded-2xl border border-[#C9A227]/40"
                />
                <figcaption className="mt-3 text-center text-sm text-[#a3a3a3]">
                  En mi barbería móvil, con la máquina en la mano
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Introducción */}
        <section className="py-20">
          <p className="max-w-3xl mx-auto px-4 sm:px-6 text-center text-xl sm:text-2xl text-[#d4d4d4] leading-relaxed">
            Hay hombres que nacen con todo y hacen poco con eso. Y hay hombres que
            empiezan con muy poco y construyen todo. Yo soy del segundo tipo, y no lo
            digo para que te impresiones, sino para que sepas que{" "}
            <span className="text-gold-gradient font-semibold">
              tu punto de partida no define tu destino.
            </span>
          </p>
        </section>

        {/* Antes y hoy */}
        <section id="cambio" className="scroll-mt-20 pb-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-10">
              Así comencé. <span className="text-gold-gradient block sm:inline">Así voy hoy.</span>
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <Comparacion
                src="/sobre-mi/antes.jpg"
                alt="Jesús López cuando comenzó, junto a un mueble de madera con sus herramientas de barbero"
                etiqueta="Antes"
                pie="Mis herramientas en un mueble de madera, al aire libre"
                forma="aspect-[3/4]"
              />
              <Comparacion
                src="/sobre-mi/hoy.jpg"
                alt="Jesús López, de chaleco y corbata, cortando el cabello a un cliente en su barbería móvil"
                etiqueta="Hoy"
                pie="Atendiendo a un cliente en mi barbería móvil"
                forma="aspect-[3/4]"
                hoy
              />
            </div>
          </div>
        </section>

        {/* 01 y 02 */}
        <section className="py-20 bg-[#0a0a0a]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
            <Capitulo numero="01" titulo="El campo">
              <p>
                Empecé trabajando en el campo. Nada glamoroso, nada de lo que muchos
                coaches hablan. Trabajo duro, sol, y la mentalidad de que así era la
                vida. El alcohol era la válvula de escape. Las excusas eran mi religión.
              </p>
            </Capitulo>
            <Capitulo numero="02" titulo="La decisión">
              <p>
                Un día algo cambió. No fue un evento dramático. Fue una decisión
                silenciosa. Me di cuenta de que mis excusas eran la única barrera real.
              </p>
              <blockquote className="border-l-2 border-[#C9A227] pl-5 text-2xl font-semibold text-white">
                &ldquo;Voy a ser responsable de mi vida.&rdquo;
              </blockquote>
              <p>Esa decisión lo cambió todo.</p>
            </Capitulo>
          </div>
        </section>

        {/* 03 El oficio */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <Foto
                src="/sobre-mi/van.jpg"
                alt="Jesús López frente a su barbería móvil"
                pie="Frente a mi barbería móvil"
                width={1200}
                height={1200}
              />
              <Capitulo numero="03" titulo="El oficio">
                <p>
                  Estudié barbería con dedicación total. No como pasatiempo, sino como
                  profesión y como escuela de disciplina. Cada corte era práctica de
                  excelencia.
                </p>
                <p>
                  Después construí mi propia barbería móvil desde cero: sin capital y
                  sin contactos, solo con el compromiso de servir bien y crecer todos
                  los días.
                </p>
              </Capitulo>
            </div>
            <h3 className="mt-16 mb-8 text-2xl sm:text-3xl font-bold text-white text-center">
              La van: <span className="text-gold-gradient">así se transformó</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <Comparacion
                src="/sobre-mi/van-antes.jpg"
                alt="Corte de cabello a un niño dentro de la van todavía sin terminar"
                etiqueta="Antes"
                pie="La van sin terminar, y ya cortando cabello"
                forma="aspect-[4/3]"
              />
              <Comparacion
                src="/sobre-mi/interior.jpg"
                alt="Interior terminado de la barbería móvil con sillón de barbero y asientos"
                etiqueta="Hoy"
                pie="El interior terminado, con sillón de barbero y sala de espera"
                forma="aspect-[4/3]"
                hoy
              />
            </div>
          </div>
        </section>

        {/* 04 Disciplina y fe */}
        <section className="py-20 bg-[#0a0a0a]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <Capitulo numero="04" titulo="Disciplina y fe">
              <p>
                Dejé el alcohol y descubrí que la claridad mental es el recurso más
                poderoso que tienes. Con ella todo mejoró: el negocio, las relaciones,
                la salud.
              </p>
              <p>
                Empecé a construir mi cuerpo con ejercicio y alimentación saludable.
                Encontré la fe como brújula y la visión como motor.
              </p>
            </Capitulo>
            <div className="w-full max-w-sm mx-auto">
              <Foto
                src="/sobre-mi/elegante.jpg"
                alt="Jesús López de camisa y corbata dentro de su barbería móvil"
                pie="Dentro de mi barbería móvil"
                width={560}
                height={933}
              />
            </div>
          </div>
        </section>

        {/* 05 El libro y hoy */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="w-full max-w-md mx-auto">
              <Foto
                src="/sobre-mi/camino.jpg"
                alt="Jesús López junto a la puerta de la 101 Mobile Barber Shop"
                pie="En la puerta de la 101 Mobile Barber Shop"
                width={1149}
                height={1436}
              />
            </div>
            <Capitulo numero="05" titulo="El libro y hoy">
              <p>
                Escribí{" "}
                <strong className="text-white">
                  &ldquo;Responsabilidad antes del Éxito&rdquo;
                </strong>{" "}
                porque esa es la verdad más importante que nadie te dice. Antes de
                buscar el éxito, debes asumir responsabilidad total. Sin ese paso,
                todo lo demás es edificar en arena.
              </p>
              <p>
                Hoy mi misión es clara: ayudar a hombres como yo, con un potencial
                enorme pero quizás sin la dirección correcta, a transformar su imagen,
                su disciplina y su mentalidad.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/libros/responsabilidad-antes-del-exito"
                  className="px-6 py-3 border border-[#C9A227] text-[#C9A227] text-sm font-semibold rounded-full hover:bg-[#C9A227] hover:text-black transition-colors"
                >
                  Conoce el libro
                </Link>
                <Link
                  href="/academia"
                  className="px-6 py-3 border border-[#C9A227] text-[#C9A227] text-sm font-semibold rounded-full hover:bg-[#C9A227] hover:text-black transition-colors"
                >
                  101 Barber Academy
                </Link>
              </div>
            </Capitulo>
          </div>
        </section>

        {/* Valores */}
        <section className="py-20 bg-[#0a0a0a]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
              Lo que me <span className="text-gold-gradient">guía</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v) => (
                <div key={v.title} className="border-t border-[#C9A227]/50 pt-5">
                  <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                  <p className="text-[#a3a3a3] text-sm leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Quieres que te <span className="text-gold-gradient">acompañe</span>?
            </h2>
            <p className="text-[#a3a3a3] mb-8">
              Si mi historia resuena contigo, escríbeme. Empecemos a construir la tuya.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A227] text-black font-bold rounded-full hover:bg-[#F5D16A] transition-all gold-glow"
            >
              Hablemos
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
