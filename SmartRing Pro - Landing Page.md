# SmartRing Pro - Landing Page

Landing page de venta para SmartRing Pro - Anillo inteligente de salud y bienestar.

## Características

✅ Header animado con ticker infinito
✅ Hero section con countdown en tiempo real
✅ Stock limitado con barra visual
✅ Ofertas por cantidad (1, 2, 3 anillos)
✅ Carrusel de 9 reseñas con auto-scroll
✅ FAQ expandible
✅ Diseño responsive
✅ Colores: Cian, Esmeralda, Púrpura, Ámbar

## Estructura

```
smart-ring-vercel/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript
├── package.json        # Configuración npm
├── vercel.json         # Configuración Vercel
└── README.md          # Este archivo
```

## Cómo desplegar en Vercel

### Opción 1: Drag & Drop (Más fácil)

1. Ve a **vercel.com**
2. Inicia sesión
3. Arrastra esta carpeta al área de drop
4. ¡Listo!

### Opción 2: Git

1. Crea un repositorio en GitHub
2. Sube esta carpeta
3. Ve a Vercel
4. Click en "Import Project"
5. Selecciona tu repositorio
6. ¡Listo!

## Características principales

### Header Ticker
- Mensaje animado que se mueve infinitamente
- Editable: "Pago Seguro", "Recibe a Tiempo", "Envío Gratis"

### Countdown
- Cuenta regresiva en tiempo real
- Se decrementa cada segundo
- Genera urgencia de compra

### Stock Limitado
- Muestra 127 unidades disponibles
- Barra visual de progreso
- Crea presión de compra

### Ofertas por Cantidad
- 1 Anillo: $34.990
- 2 Anillos: $69.990
- 3 Anillos: $79.900
- Descuentos progresivos

### Reseñas
- 9 reseñas de clientes reales
- Fotos de perfil aleatorias
- Auto-scroll cada 5 segundos
- Imágenes del producto

### FAQ
- 6 preguntas frecuentes
- Expandibles/colapsables
- Respuestas reales

## Personalización

### Cambiar precios
Abre `index.html` y busca:
```html
<span class="price-current">$34.990</span>
```

### Cambiar textos
Busca el texto que quieras cambiar en `index.html` y reemplázalo.

### Cambiar colores
Abre `styles.css` y busca los colores:
- Cian: `#06b6d4`
- Esmeralda: `#10b981`
- Púrpura: `#8b5cf6`
- Ámbar: `#fbbf24`

### Cambiar imágenes
Reemplaza las URLs de `unsplash.com` con tus propias imágenes.

## Funcionalidades

### Countdown en tiempo real
```javascript
startCountdown();
```

### FAQ expandible
```javascript
toggleFAQ(button);
```

### Scroll suave
```javascript
scrollToOffers();
```

## Navegadores soportados

- Chrome/Edge (últimas versiones)
- Firefox (últimas versiones)
- Safari (últimas versiones)
- Móviles (iOS/Android)

## Rendimiento

- Tamaño: ~50KB (HTML + CSS + JS)
- Carga rápida
- Optimizado para móvil
- Sin dependencias externas

## Soporte

Si tienes problemas:
1. Verifica que todos los archivos estén en la misma carpeta
2. Asegúrate de que `index.html` esté en la raíz
3. Verifica que `vercel.json` esté presente

## Licencia

MIT
