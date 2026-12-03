import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { productos } from "@/lib/tienda";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Pomada y aceite para barba de 101 Mobile Barber Shop.",
  alternates: { canonical: "/tienda" },
};

export default function TiendaPage() {
  return (
    <>
      <Header />
      <main className="bg-[#080808] text-white pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C9A227] text-sm tracking-[0.3em] font-bold">
            101 MOBILE BARBER SHOP
          </p>
          <h1 className="text-4xl md:text-6xl font-black mt-4">TIENDA</h1>
          <p className="text-[#bdbdbd] text-lg mt-5">
            Productos para tu cabello y tu barba.
          </p>

          <div id="productos" className="grid sm:grid-cols-2 gap-8 mt-14 text-left">
            {productos.map((producto) => (
              <article
                key={producto.nombre}
                className="border border-white/10 bg-[#111] p-6 flex flex-col"
              >
                <div className="relative aspect-square bg-black flex items-center justify-center text-[#555] text-sm">
                  {producto.imagen ? (
                    <Image
                      src={producto.imagen}
                      alt={producto.nombre}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    "Foto próximamente"
                  )}
                </div>

                <h2 className="text-2xl font-black mt-5">{producto.nombre}</h2>
                <p className="text-[#a3a3a3] mt-2">{producto.descripcion}</p>
                <p className="text-[#C9A227] text-xl font-bold mt-4 mb-5">
                  {producto.precio ?? "Precio próximamente"}
                </p>

                {producto.linkDePago ? (
                  <a
                    href={producto.linkDePago}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto block text-center bg-[#C9A227] text-black font-black px-6 py-3 hover:opacity-90"
                  >
                    COMPRAR
                  </a>
                ) : (
                  <span className="mt-auto block text-center border border-white/15 text-[#777] font-black px-6 py-3">
                    PRÓXIMAMENTE
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
