export type Producto = {
  nombre: string;
  descripcion: string;
  precio?: string;
  imagen?: string; // ruta dentro de public/, ej. "/tienda/pomada.jpg"
  linkDePago?: string; // Stripe Payment Link
};

export const productos: Producto[] = [
  {
    nombre: "Pomada",
    descripcion: "Para peinar y dar forma a tu corte.",
  },
  {
    nombre: "Aceite para barba",
    descripcion: "Para el cuidado diario de tu barba.",
  },
];
