# PANIKO — Resumen del Proyecto Web

## Estado Actual: Deploy pendiente (Vercel auth pendiente)

---

## Información de Marca

- **Nombre**: Paniko Sandwich & Boneless
- **Instagram**: @panikofood
- **TikTok**: @panikosyb
- **WhatsApp**: 320 963 9322 (wa.me/573209639322)
- **Dirección**: Transversal 78D #10A-18, Villa Alsacia, Castilla, Kennedy, Bogotá
- **Local físico**: Sí

## Horarios
- Lunes: Cerrado
- Mar a Jue: 2:00 PM - 9:00 PM
- Vie y Sáb: 2:00 PM - 10:30 PM
- Festivos: 2:00 PM - 8:00 PM

## Colores
- Primario (Púrpura): `#8003B2`
- Secundario (Blanco): `#FFFFFF`
- Terciario (Negro): `#000000`

## Tipografía
- Display: HEAVITAS (pendiente instalar fuente)
- Body: Inter

## Tono de Marca
- Irreverente, divertido
- Público: 20-50 años, mixto, medio-alto/alto

## Diferenciadores
- Salsas y recetas propias no tradicionales en Bogotá
- Boneless con nombre único en Bogotá
- Sandwiches con nombres estilo streetwear (V-KA, CUBANIK, PARRIK)

## Competencia
- Vicio (España) — referencia de diseño
- Frikn (Medellín) — marca grande
- Tesoro — marca pequeña como Paniko

## Stack Técnico
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Estructura del Proyecto (C:\paniko-web)
```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx (usa logo.jpeg)
│   ├── Hero.tsx (fondo cubanik.jpeg)
│   ├── FeaturedProducts.tsx (cubanik, vka, boneless)
│   ├── MenuSection.tsx (marquee + tabs)
│   ├── Story.tsx (fondo cara.jpeg)
│   ├── Testimonials.tsx
│   ├── OrderCTA.tsx (fondo domicilio.jpeg)
│   ├── Location.tsx
│   ├── Footer.tsx
│   └── CustomCursor.tsx (cara2.jpeg como cursor)
├── data/
│   └── menu.ts
└── lib/
    └── utils.ts
```

## Imágenes en public/images/
- `cubanik.jpeg` — Hero + Destacados
- `vka.jpeg` — Destacados
- `boneless.jpeg` — Destacados (reemplaza meatball)
- `meatball.jpeg` — disponible
- `cara.jpeg` — Fondo sección Historia
- `cara2.jpeg` — Cursor personalizado
- `domicilio.jpeg` — Fondo sección Pedidos
- `logo.jpeg` — Navbar (reemplaza texto PANIKO)

## Menú Completo

### Sandwiches
| Producto | Precio | Descripción |
|----------|--------|-------------|
| PANIKO V-KA | $24,900 | Milanesa de pollo en salsa vodka con queso fundido y rugula |
| PANIKO MEATBALL | $26,800 | Tres albóndigas en salsa brutal, queso derretido y pan ciabatta |
| CUBANIK | $31,500 | Cerdo 8h, mozzarella, costilla ahumada, jamón, pepinillos, mostaza |
| ROASTEEK | $32,500 | Roast beef, cheddar cremoso, vegetales, salsa de la casa |
| PARRIK | $34,000 | Lomo fino a la parrilla, mayochimichurri, queso fundido |

**Combo**: +$8,000 (papas + limonada refill o Coca mini)

### Fries Panink
| Producto | Precio |
|----------|--------|
| MEATBALL FRIES | $22,900 |
| V-KA FRIES | $22,900 |
| CUBANIK FRIES | $24,500 |

### Boneless
| Producto | Precio | Peso |
|----------|--------|------|
| PERSONAL | $26,900 | 200gr boneless + 150gr papa |
| DOBLE | $45,500 | 450gr boneless + 150gr papa |

**Salsas**: Mostaza de uchuva, Miel mostaza, Maracuyá dulce, BBQ Panik, Lemon Pepper, Búfalo, Red Paniko
**Aderezos**: Ranch, Ranch tocineta, Favorita Panik, Cheddar

### Entradas ($12,000 c/u)
- Bites de Jalapeño (6)
- Aros de Cebolla Apanada (8)
- Dedetos de Mozarella (4)

### Postres
- Churros (Chocolate o Arequipe) — $11,000

### Bebidas
| Producto | Precio |
|----------|--------|
| TORONIKA | $9,500 |
| MARACUYANIK | $9,500 |
| PIÑA SPICY | $9,500 |
| LIMONADA DE JAMAICA | $5,500 |
| COCACOLA 350ml | $5,500 |
| JUGOS NATURALES | $7,000 |
| REFILL | $9,000 |

## Dirección Creativa (estilo Vicio)
- Estética cinematográfica, fondo oscuro
- Púrpura como acento, negro como base
- Tipografía gigante (15vw hero)
- Marquee horizontal de productos
- Imágenes con zoom hover
- Cursor personalizado (desktop only)
- Mobile-first, animaciones suaves

## Secciones de la Web
1. **Hero** — Fondo CUBANIK + headline gigante + CTA WhatsApp
2. **Destacados** — 3 cards con fotos (CUBANIK, V-KA, BONELESS)
3. **Menú** — Marquee + tabs por categoría + grid responsive
4. **Historia** — Fondo cara.jpeg + valores de marca
5. **Testimonios** — Social proof
6. **CTA Pedidos** — Fondo domicilio.jpeg + WhatsApp + Rappi
7. **Ubicación** — Mapa + info contacto + horarios
8. **Footer** — Links + redes

## Comandos Útiles
```bash
# Desarrollo
cd C:\paniko-web
npm run dev  # Corre en puerto 3005

# Build producción
npm run build
npm start
```

## Pendiente para mañana
1. **Deploy a Vercel** — Necesita autenticación (token o login)
   - Ir a https://vercel.com/account/tokens
   - Crear token
   - Usar: `vercel deploy --prod --token <TOKEN>`
2. **Fuente HEAVITAS** — Instalar en public/fonts/heavitas.woff2
3. **Fotos faltantes** — bebidas, fries, local, equipo
4. **Testimonios reales** — Revisar Instagram @panikofood
5. **Dominio propio** — Comprar paniko.com.co o similar

## Notas Importantes
- Puerto local: 3005 (3000 lo tiene el POS)
- Acceso local: http://127.0.0.1:3005
- Acceso red: http://192.168.2.21:3005
- El cursor custom solo funciona en desktop (hidden en mobile)
- Las imágenes están en C:\paniko-web\public\images\
