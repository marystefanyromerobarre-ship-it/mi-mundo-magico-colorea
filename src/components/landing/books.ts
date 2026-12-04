export type Book = { id: string; title: string; desc: string; emoji: string; from: string; to: string };
export const BOOKS: Book[] = [
  { id: "postres", title: "Comida y postres tiernos", desc: "Donas, cupcakes, helados, bubble tea, macarons y dulces kawaii.", emoji: "🧁", from: "var(--primary)", to: "var(--accent)" },
  { id: "gansitos", title: "Los gansitos de la granja", desc: "Gansitos, fresas, huertos, animales y aventuras en el campo.", emoji: "🐥", from: "var(--accent)", to: "var(--secondary)" },
  { id: "otono", title: "Suéteres y bellotas", desc: "Erizos, ardillas, bellotas, hojas y escenas acogedoras de otoño.", emoji: "🦔", from: "oklch(0.75 0.14 55)", to: "var(--accent)" },
  { id: "ajolotes", title: "Ajolotes kawaii", desc: "Ajolotes, bubble tea, mochis, pasteles y dulces adorables.", emoji: "🌸", from: "var(--violet)", to: "var(--primary)" },
  { id: "dinosaurios", title: "Dinosaurios", desc: "Dinosaurios amigables, huevos, volcanes y paisajes prehistóricos.", emoji: "🦕", from: "var(--secondary)", to: "var(--sky)" },
];
