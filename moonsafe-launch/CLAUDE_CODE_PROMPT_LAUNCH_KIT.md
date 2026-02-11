# FASE: Product Hunt Launch Kit Integration

## CONTEXTO
MoonSafe está preparándose para lanzar en Product Hunt. Necesitamos integrar todos los elementos del launch kit para tener una app pulida y lista para impresionar.

## ARCHIVOS A CREAR/MODIFICAR

### 1. public/manifest.json
Crear archivo PWA manifest:
```json
{
  "name": "MoonSafe - Trade Memecoins Safely",
  "short_name": "MoonSafe",
  "description": "AI-powered exit strategies and insider detection for memecoin traders",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0ea5e9",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### 2. Actualizar src/app/layout.tsx
Añadir meta tags completos para SEO y Open Graph:
- Metadata con title, description, keywords
- Open Graph tags para compartir
- Twitter card tags
- PWA meta tags
- Apple mobile web app tags
- Favicon links

### 3. Mejorar src/app/globals.css
Añadir animaciones profesionales:
- fadeIn, slideUp, slideDown, scaleIn
- shimmer para loading states
- bounce-soft, float para elementos decorativos
- glow-pulse para CTAs
- Clases .animate-fade-in, .animate-slide-up, etc.
- Clases .animate-stagger-1 a .animate-stagger-5 para delays
- Transiciones suaves globales
- Estilos de botones app-like con feedback táctil
- Card hover effects
- Glass morphism utility
- Custom scrollbar

### 4. Crear src/components/ui/index.tsx
Componentes UI profesionales:
- Spinner (loading)
- Skeleton (loading placeholders)
- Toast (notifications)
- Modal
- Button (con variantes: primary, secondary, outline, ghost, danger)
- Badge
- Progress bar
- Card
- Input (con label, error, icon)
- Tooltip

### 5. Crear src/components/ProductHuntBadge.tsx
Componentes para Product Hunt:
- ProductHuntBadge: badge oficial de PH
- LaunchBanner: banner fijo arriba durante launch
- FloatingPHBadge: badge flotante esquina inferior

### 6. Crear public/logo.svg
Logo SVG de MoonSafe:
- Fondo gradient azul (#0ea5e9 a #0284c7)
- Luna blanca con cráteres sutiles
- Silueta de escudo semi-transparente
- Bordes redondeados (rx="96" para 512px)

### 7. Crear public/icon.svg
Favicon SVG simplificado:
- 32x32 viewBox
- Mismo estilo que logo pero simplificado

### 8. Crear src/app/producthunt/page.tsx
Página especial de launch:
- Header con logo
- Hero: "We're launching today!"
- Product Hunt badge grande
- CTA naranja para upvote
- Stats: upvotes, rank, time left
- Rewards section (1 month free, discord, early features)
- How to support (3 pasos)
- Social share buttons (Twitter, LinkedIn)
- Footer

## CAMBIOS EN PÁGINAS EXISTENTES

### Landing page (src/app/page.tsx)
- Añadir animaciones a secciones (animate-slide-up con stagger)
- Mejorar hover states en cards
- Añadir badge de Product Hunt si estamos en launch

### Dashboard (src/app/dashboard/page.tsx)
- Usar componentes de src/components/ui
- Añadir loading states con Skeleton
- Mejorar feedback visual en acciones
- Animaciones al cargar resultados

## CRITERIOS DE ÉXITO
- Todas las páginas tienen animaciones suaves
- Loading states en todas las acciones
- PWA instalable en móvil
- Meta tags correctos (verificar con https://metatags.io)
- Lighthouse score > 90
- Responsive perfecto en móvil

## NOTAS
- No uses librerías externas de animación (Framer Motion, etc.) - usa CSS puro
- Mantén bundle size pequeño
- Asegura que las animaciones no afecten performance
- Testea en móvil real si es posible
