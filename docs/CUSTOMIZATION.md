# Personalización de páginas de error

Cada plantilla puede personalizarse según el proyecto. Esta guía explica
cómo adaptar cada elemento sin romper la coherencia del ecosistema.

**Última actualización:** 2026-10-16

---

## 1. Cambiar el icono

Por defecto, cada plantilla usa un icono específico de Lucide. Para
cambiarlo, edita la línea del `<i>`:

```html
<i data-lucide="search-x" class="w-12 h-12 text-slate-400"></i>
```

**Iconos disponibles por código de error:**

| Código | Icono | Concepto |
| :--- | :--- | :--- |
| 404 | `search-x` | Búsqueda fallida |
| 500 | `server-crash` | Servidor caído |
| 502 | `unplug` | Desconectado |
| 503 | `wrench` | Mantenimiento |
| 504 | `clock` | Tiempo de espera |

**Alternativas:**

| Icono | Lucide | Concepto |
| :--- | :--- | :--- |
| Brújula | `compass` | Navegación |
| Mapa | `map` | Exploración |
| Alerta | `alert-circle` | Advertencia |
| Enlace roto | `unlink` | Enlace roto |
| Servidor | `server` | Infraestructura |
| Caja | `package` | Paquete |

**Verifica que el icono existe** en [lucide.dev](https://lucide.dev/icons/).

---

## 2. Cambiar el color

Por defecto, todas las plantillas usan **slate** (neutro). Si quieres
usar otro color:

### 2.1. Cambiar el color del icono

```html
<!-- Antes -->
<div class="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center">
    <i data-lucide="search-x" class="w-12 h-12 text-slate-400"></i>
</div>

<!-- Después (azul) -->
<div class="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center">
    <i data-lucide="search-x" class="w-12 h-12 text-blue-600"></i>
</div>
```

### 2.2. Cambiar el color del botón

```html
<!-- Antes -->
<a href="https://y49uil4r.com"
   class="inline-flex items-center justify-center gap-2 bg-slate-700 text-white text-sm font-bold px-8 py-3 rounded-lg shadow-md shadow-slate-500/20 hover:bg-slate-800 transition-all mb-6">

<!-- Después (azul) -->
<a href="https://y49uil4r.com"
   class="inline-flex items-center justify-center gap-2 bg-blue-600 text-white text-sm font-bold px-8 py-3 rounded-lg shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all mb-6">
```

### 2.3. Cambiar el color del badge

```html
<!-- Antes -->
<div class="inline-flex items-center gap-2 px-2.5 py-1 mb-12 text-[10px] font-bold tracking-[0.2em] text-slate-700 uppercase bg-slate-100 rounded-md">

<!-- Después (azul) -->
<div class="inline-flex items-center gap-2 px-2.5 py-1 mb-12 text-[10px] font-bold tracking-[0.2em] text-blue-700 uppercase bg-blue-50 rounded-md">
```

**Nota:** Si cambias un color, cámbialo en **todos** los elementos
relacionados (badge, icono, botón) para mantener coherencia.

---

## 3. Cambiar el texto

### 3.1. Cambiar el título

```html
<!-- Antes -->
<h1 class="text-6xl md:text-7xl font-extrabold text-slate-900 mb-3 tracking-tight">
    404
</h1>

<!-- Después -->
<h1 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
    Page not found
</h1>
```

### 3.2. Cambiar la descripción

```html
<!-- Antes -->
<p class="text-base text-slate-500 mb-10 leading-relaxed max-w-md mx-auto">
    The page you are looking for doesn't exist or has been moved.
</p>

<!-- Después -->
<p class="text-base text-slate-500 mb-10 leading-relaxed max-w-md mx-auto">
    We couldn't find what you were looking for. Please check the URL.
</p>
```

### 3.3. Cambiar el texto del badge

```html
<!-- Antes -->
404 — Not Found

<!-- Después -->
ERROR — 404
```

---

## 4. Añadir el logo del proyecto

Si el proyecto tiene logo, añádelo arriba del badge:

```html
<div class="flex justify-center mb-8">
    <img src="https://assets.y49uil4r.com/logo.svg" alt="Logo" class="h-12">
</div>
```

**Ubicación:** Justo después del `<main>` y antes del badge.

---

## 5. Añadir navegación al 404

Si quieres que el usuario tenga más opciones de navegación, añade
enlaces a otros servicios del ecosistema:

```html
<div class="border-t border-slate-100 pt-8 mt-8">
    <p class="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-4">
        Explore the ecosystem
    </p>
    <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium">
        <a href="https://me.y49uil4r.com" class="text-slate-500 hover:text-blue-600 transition-colors">Personal Website</a>
        <a href="https://port.y49uil4r.dev" class="text-slate-500 hover:text-blue-600 transition-colors">Portfolio</a>
        <a href="https://books.y49uil4r.dev" class="text-slate-500 hover:text-blue-600 transition-colors">Books Library</a>
        <a href="https://web.lab-loc.dev" class="text-slate-500 hover:text-blue-600 transition-colors">Our LAB</a>
    </div>
</div>
```

---

## 6. Añadir un buscador

Si el proyecto tiene búsqueda, añade un formulario:

```html
<form action="https://y49uil4r.com/search" method="get" class="mb-8">
    <input type="text" name="q" placeholder="Search the ecosystem..."
           class="w-full max-w-md mx-auto px-4 py-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors">
</form>
```

**Nota:** Requiere que el proyecto tenga una página de búsqueda.

---

## 7. Añadir modo oscuro

Si quieres añadir modo oscuro a la plantilla:

```html
<body class="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex items-center justify-center min-h-screen p-4">
```

Y adapta los colores:

```html
<div class="bg-slate-100 dark:bg-slate-800 ...">
```

**Nota:** Requiere configurar Tailwind para usar la clase `dark`.

---

## 8. Cambiar la tipografía

Si quieres usar otra tipografía:

### 8.1. Cambiar en el `<head>`

```html
<link href="https://fonts.googleapis.com/css2?family=TuFuente:wght@400;600;700;800&display=swap" rel="stylesheet">
```

### 8.2. Cambiar en `src/input.css`

```css
body {
  font-family: 'TuFuente', sans-serif;
}
```

---

## 9. Traducir al español

Si quieres una versión en español:

```html
<html lang="es">
...
<h1>Página no encontrada</h1>
<p>La página que buscas no existe o ha sido movida.</p>
<a href="https://y49uil4r.com">Volver al hub</a>
<a href="mailto:hello@y49uil4r.com">Reportar un enlace roto</a>
```

---

## 10. Resumen de personalizaciones

| Elemento | Dónde cambiarlo | Fácil |
| :--- | :--- | :--- |
| **Icono** | Línea del `<i>` | ✅ |
| **Color** | Clases de Tailwind | ✅ |
| **Texto** | `<h1>` y `<p>` | ✅ |
| **Logo** | Añadir `<img>` | ✅ |
| **Navegación** | Añadir `<div>` | ✅ |
| **Buscador** | Añadir `<form>` | ✅ |
| **Modo oscuro** | Añadir `dark:` | ⚠️ |
| **Tipografía** | Cambiar fonts | ⚠️ |
| **Traducción** | Cambiar textos | ✅ |

---

**Fin de la guía.**