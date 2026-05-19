export interface MenuItem {
  name: string;
  price: number;
  description: string;
  options?: string[];
  extras?: { name: string; price: number }[];
  isHero?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "sandwiches",
    name: "Sandwiches",
    items: [
      {
        name: "PANIKO V-KA",
        price: 24900,
        description:
          "Milanesa de pollo en salsa vodka con queso fundido y rugula.",
        isHero: true,
      },
      {
        name: "PANIKO MEATBALL",
        price: 26800,
        description:
          "Tres albóndigas en salsa brutal, queso derretido y pan ciabatta.",
        isHero: true,
      },
      {
        name: "CUBANIK",
        price: 31500,
        description:
          "Cerdo de cocción lenta durante 8 horas, mozzarella, trozos de costilla ahumada, jamón, pepinillos y mostaza.",
        isHero: true,
      },
      {
        name: "ROASTEEK",
        price: 32500,
        description:
          "Roast beef caliente cortado finamente, cheddar cremoso, vegetales frescos y salsa de la casa.",
      },
      {
        name: "PARRIK",
        price: 34000,
        description:
          "Lomo fino a la parrilla, mayochimichurri, queso fundido y vegetales frescos.",
      },
    ],
  },
  {
    id: "fries",
    name: "Fries Panink",
    items: [
      {
        name: "MEATBALL FRIES",
        price: 22900,
        description:
          "300gr de papa francesa, albóndigas, mozzarella y salsa brutal.",
      },
      {
        name: "V-KA FRIES",
        price: 22900,
        description:
          "300gr de papa francesa, trozos de milanesa de pollo en salsa vodka, mozzarella y aderezo de la casa.",
      },
      {
        name: "CUBANIK FRIES",
        price: 24500,
        description:
          "300gr de papa francesa, cerdo mechado, trozos de costilla, pepinillos y mozzarella.",
      },
    ],
  },
  {
    id: "boneless",
    name: "Boneless",
    items: [
      {
        name: "PERSONAL",
        price: 26900,
        description:
          "200gr de boneless y 150gr de papa francesa bañados en salsa.",
        options: [
          "Mostaza de uchuva",
          "Miel mostaza",
          "Maracuyá dulce",
          "BBQ Panik",
          "Lemon Pepper",
          "Búfalo",
          "Red Paniko",
        ],
        extras: [
          { name: "Dipper tamaño max", price: 11000 },
          { name: "Aderezo extra", price: 4000 },
          { name: "Paniko Fries 150gr", price: 5000 },
        ],
      },
      {
        name: "DOBLE",
        price: 45500,
        description:
          "450gr de boneless y 150gr de papa francesa bañados en salsa.",
        options: [
          "Mostaza de uchuva",
          "Miel mostaza",
          "Maracuyá dulce",
          "BBQ Panik",
          "Lemon Pepper",
          "Búfalo",
          "Red Paniko",
        ],
        extras: [
          { name: "Dipper tamaño max", price: 11000 },
          { name: "Aderezo extra", price: 4000 },
          { name: "Paniko Fries 150gr", price: 5000 },
        ],
      },
    ],
  },
  {
    id: "entradas",
    name: "Entradas",
    items: [
      {
        name: "BITES DE JALAPEÑO (6)",
        price: 12000,
        description: "Jalapeños apanados.",
      },
      {
        name: "AROS DE CEBOLLA APANADA (8)",
        price: 12000,
        description: "Aros de cebolla apanados.",
      },
      {
        name: "DEEDITOS DE MOZARELLA (4)",
        price: 12000,
        description: "Dedos de mozzarella apanados.",
      },
    ],
  },
  {
    id: "postres",
    name: "Postres",
    items: [
      {
        name: "CHURROS",
        price: 11000,
        description: "Churros acompañados de chocolate o arequipe.",
        options: ["Chocolate", "Arequipe"],
      },
    ],
  },
  {
    id: "bebidas",
    name: "Bebidas",
    items: [
      {
        name: "TORONIKA",
        price: 9500,
        description:
          "Soda de toronja fresca con limón, óleo de chile morita y escarcha de sal de Jamaica.",
      },
      {
        name: "MARACUYANIK",
        price: 9500,
        description:
          "Soda de maracuyá natural con hierbabuena macerada.",
      },
      {
        name: "PIÑA SPICY",
        price: 9500,
        description:
          "Soda de piña especiada con jalapeño, semillas de cilantro y limón.",
      },
      {
        name: "LIMONADA DE JAMAICA",
        price: 5500,
        description: "Limonada de Jamaica.",
      },
      {
        name: "COCACOLA 350ml",
        price: 5500,
        description: "Coca-Cola 350ml.",
      },
      {
        name: "JUGOS NATURALES",
        price: 7000,
        description: "Jugos naturales.",
      },
      {
        name: "REFILL",
        price: 9000,
        description: "Refill de bebida.",
      },
    ],
  },
];

export const comboInfo = {
  name: "Hazlo Combo",
  price: 8000,
  includes: [
    "Papas francesas",
    "Limonada de la casa con refill o Coca Cola mini",
  ],
  appliesTo: "Todos los sandwiches",
};

export const heroProducts = [
  {
    name: "CUBANIK",
    tagline: "8 horas de cocción. 0 segundos de arrepentimiento.",
    description:
      "Cerdo de cocción lenta durante 8 horas, mozzarella, trozos de costilla ahumada, jamón, pepinillos y mostaza.",
    price: 31500,
  },
  {
    name: "PANIKO V-KA",
    tagline: "Salsa vodka. Actitud Paniko.",
    description:
      "Milanesa de pollo en salsa vodka con queso fundido y rugula.",
    price: 24900,
  },
  {
    name: "PANIKO MEATBALL",
    tagline: "Albóndigas brutales. Punto.",
    description:
      "Tres albóndigas en salsa brutal, queso derretido y pan ciabatta.",
    price: 26800,
  },
];
