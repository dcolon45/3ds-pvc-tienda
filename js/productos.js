/* ============================================================
   3D's PVC Innovative - Tienda Online
   Evaluación Final 7.1 - WADE 1000L
   ============================================================
   Archivo de datos: catálogo de productos.
   Se carga en todas las páginas que necesitan mostrar productos
   (inicio, tienda, detalle, carrito).
   ============================================================ */

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Kit Cocina Minimalista – Blanco Mate",
    categoria: "cocina",
    precio: 1224.00,
    imagen: "images/proyecto1.jpg",
    descripcionCorta: "Kit completo de paneles PVC blanco mate para cocina, 12 pies lineales.",
    descripcionLarga: "Kit completo de paneles de PVC en acabado blanco mate, ideal para cocinas modernas y minimalistas. Incluye gabinetes superiores e inferiores, herrajes y guía de instalación. Resistente a la humedad y fácil de limpiar.",
    stock: 8
  },
  {
    id: 2,
    nombre: "Kit Cocina Moderna – Gris Antracita",
    categoria: "cocina",
    precio: 1480.00,
    imagen: "images/proyecto2.jpg",
    descripcionCorta: "Paneles en gris antracita con espacio para iluminación LED integrada.",
    descripcionLarga: "Elegante kit de cocina en tono gris antracita, diseñado para integrar iluminación LED bajo gabinetes. Incluye herrajes en negro mate y paneles resistentes a manchas y rayones.",
    stock: 5
  },
  {
    id: 3,
    nombre: "Kit Cocina con Isla – Madera y Negro",
    categoria: "cocina",
    precio: 2150.00,
    imagen: "images/proyecto3.jpg",
    descripcionCorta: "Combinación de paneles en madera y negro, incluye isla central.",
    descripcionLarga: "Kit premium que combina paneles en acabado madera natural y negro mate. Incluye estructura para isla central con espacio para asientos, encimera resistente al calor y herrajes de alta durabilidad.",
    stock: 3
  },
  {
    id: 4,
    nombre: "Panel Fachada – Gris Cemento (por pie²)",
    categoria: "fachada",
    precio: 12.50,
    imagen: "images/proyecto4.jpg",
    descripcionCorta: "Panel de PVC tipo cemento, resistente al clima tropical. Precio por pie cuadrado.",
    descripcionLarga: "Panel de PVC con acabado tipo cemento, diseñado para resistir lluvia y sol intenso sin necesidad de pintura periódica. Precio cotizado por pie cuadrado de instalación.",
    stock: 500
  },
  {
    id: 5,
    nombre: "Panel Fachada – Negro Elegante (por pie²)",
    categoria: "fachada",
    precio: 14.00,
    imagen: "images/proyecto5.jpg",
    descripcionCorta: "Panel de PVC color negro para fachadas comerciales y residenciales.",
    descripcionLarga: "Panel de PVC en color negro mate, ideal para dar una imagen moderna y sofisticada a locales comerciales o residencias. Precio cotizado por pie cuadrado de instalación.",
    stock: 500
  },
  {
    id: 6,
    nombre: "Panel Fachada Mixta – PVC y Aluminio (por pie²)",
    categoria: "fachada",
    precio: 16.75,
    imagen: "images/proyecto6.jpg",
    descripcionCorta: "Combinación de PVC y marcos de aluminio para mayor durabilidad.",
    descripcionLarga: "Sistema mixto que combina paneles de PVC con marcos de aluminio reforzado, ideal para fachadas con grandes ventanales. Mayor durabilidad estructural ante condiciones climáticas extremas.",
    stock: 300
  },
  {
    id: 7,
    nombre: "Kit de Instalación Profesional",
    categoria: "accesorios",
    precio: 175.00,
    imagen: "images/equipo.jpg",
    descripcionCorta: "Herramientas y materiales necesarios para una instalación profesional.",
    descripcionLarga: "Incluye adhesivo especializado para PVC, perfiles de remate, tornillería, y guía detallada paso a paso para una instalación profesional sin necesidad de contratar un instalador externo.",
    stock: 20
  },
  {
    id: 8,
    nombre: "Servicio de Instalación a Domicilio",
    categoria: "accesorios",
    precio: 350.00,
    imagen: "images/equipo.jpg",
    descripcionCorta: "Un técnico certificado realiza la instalación completa en tu hogar.",
    descripcionLarga: "Servicio de instalación profesional realizado por nuestro equipo certificado. Incluye visita de evaluación, instalación completa y garantía de mano de obra por 1 año.",
    stock: 50
  }
];

/* ============================================================
   Función auxiliar: busca un producto por su ID
   Se reutiliza en la página de detalle y en el carrito
   ============================================================ */
function buscarProductoPorId(id) {
  // Usamos find(), un método de arreglos, para localizar el producto
  return PRODUCTOS.find(function (producto) {
    return producto.id === Number(id);
  });
}

/* ============================================================
   Función auxiliar: formatea un número como precio en dólares
   ============================================================ */
function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
