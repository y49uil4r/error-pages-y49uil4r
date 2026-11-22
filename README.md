
# error-pages-y49uil4r

Páginas de error centralizadas para el ecosistema **y49uil4r**.

**Plantillas:** 404, 500, 502, 503, 504
**Stack:** Tailwind CSS v4 + Lucide + Inter + JetBrains Mono

---

## ¿Qué es esto?

Un repositorio centralizado que contiene las plantillas para todas las páginas de error utilizadas en el ecosistema y49uil4r. Cada proyecto copia las plantillas que necesita desde aquí.

## ¿Por qué centralizado?

- **Sin duplicación:** Una única fuente de verdad.
- **Fácil mantenimiento:** Actualiza una vez, propaga en todas partes.
- **Consistencia:** Todos los proyectos usan el mismo diseño.
- **Escalabilidad:** Añadir un nuevo proyecto es trivial.

## Plantillas

| Plantilla | Código | Icono | Uso |
| :--- | :--- | :--- | :--- |
| [`404.html`](templates/404.html) | 404 | `search-x` | No Encontrado (Not Found) |
| [`500.html`](templates/500.html) | 500 | `server-crash` | Error Interno del Servidor (Internal Server Error) |
| [`502.html`](templates/502.html) | 502 | `unplug` | Puerta de Enlace Inválida (Bad Gateway) |
| [`503.html`](templates/503.html) | 503 | `wrench` | Servicio No Disponible (Service Unavailable) |
| [`504.html`](templates/504.html) | 504 | `clock` | Tiempo de Espera Agotado (Gateway Timeout) |

**Nota:** Cloudflare Pages solo detecta automáticamente el archivo `404.html`. Las otras plantillas (500, 502, 503, 504) requieren un plan de pago (Custom Errors) o un Worker para ser servidas.

## Diseño

Todas las plantillas comparten un diseño común:

- **Diseño centrado** — sin tarjeta, sin columnas, sin imágenes.
- **Insignia de estado** — gris pizarra con un punto animado.
- **Icono circular** — icono de Lucide en un círculo gris suave.
- **Código grande** — el código HTTP como elemento principal.
- **Etiqueta mono** — el nombre del error en JetBrains Mono.
- **Descripción** — explicación breve y legible para humanos.
- **CTA** — "Volver al hub" (botón gris) + "Reportar un problema" (enlace).
- **Pie de página** — copyright + enlaces de licencia.

## Stack

- **HTML** — Marcado semántico.
- **CSS** — [Tailwind CSS v4](https://tailwindcss.com/) (en tiempo de compilación).
- **Iconos** — [Lucide](https://lucide.dev/) (vía CDN).
- **Fuentes** — [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono).
- **Alojamiento** — N/A (este es un repositorio de plantillas, no un sitio desplegado).

## Estructura

```
error-pages-y49uil4r/
├── README.md
├── LICENSE                       # MIT (código)
├── LICENSE-CONTENT               # Todos los derechos reservados (contenido)
├── .gitignore
├── package.json
├── src/
│   └── input.css                 # Directivas de Tailwind
├── dist/
│   └── output.css                # Generado (ignorado por git)
├── templates/
│   ├── 404.html
│   ├── 500.html
│   ├── 502.html
│   ├── 503.html
│   └── 504.html
├── docs/
│   ├── PROPAGATION.md            # Cómo propagar a los proyectos
│   ├── CUSTOMIZATION.md          # Cómo personalizar cada plantilla
│   └── CHECKLIST.md              # Lista de verificación
└── scripts/
    └── propagate.sh              # Script de propagación automática
```

## Cómo usar

### 1. Propagar manualmente

```bash
# Desde error-pages-y49uil4r
cp templates/404.html ~/GitHub/mi-proyecto/
cp src/input.css ~/GitHub/mi-proyecto/src/
```

### 2. Propagar con el script

```bash
# Desde error-pages-y49uil4r
./scripts/propagate.sh ~/GitHub/mi-proyecto
```

### 3. Compilar el CSS

```bash
cd ~/GitHub/mi-proyecto
npm install
npm run build
```

### 4. Verificar

```bash
grep "text-6xl" dist/output.css
```

### 5. Probar localmente

```bash
python3 -m http.server 8000
```

Abrir: `http://localhost:8000/404.html`

## Documentación

- **[docs/PROPAGATION.md](docs/PROPAGATION.md)** — Cómo propagar las plantillas a cualquier proyecto.
- **[docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)** — Cómo personalizar iconos, colores, texto y más.
- **[docs/CHECKLIST.md](docs/CHECKLIST.md)** — Lista de verificación para cada propagación.

## Compilación

```bash
# Instalar dependencias
npm install

# Compilar CSS
npm run build

# Observar CSS (desarrollo)
npm run watch:css
```

## Licencia

Este repositorio contiene **código** y **contenido**, licenciados por separado.

### Código
Todo el código fuente (HTML, CSS, scripts) está licenciado bajo la **Licencia MIT**. Ver [LICENSE](LICENSE).

### Contenido
Todo el contenido (diseño, documentación, plantillas) es **Todos los Derechos Reservados**. Ver [LICENSE-CONTENT](LICENSE-CONTENT).

### Recursos de terceros
Cualquier recurso de terceros (iconos de Lucide, fuentes) está licenciado bajo sus respectivas licencias.

## Contacto

- **Email:** me@y49uil4r.com
- **GitHub:** [@y49uil4r](https://github.com/y49uil4r)
- **Sitio Web:** [https://me.y49uil4r.com](https://me.y49uil4r.com)

---

**Fast & Secure by Design.**
**Enseñar también es asegurar.**
