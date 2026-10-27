# Propagación de páginas de error

Guía para propagar las páginas de error del repo `error-pages-y49uil4r`
a cualquier proyecto del ecosistema.

**Última actualización:** 2026-10-16

---

## 1. Requisitos previos

Antes de propagar, verifica que el proyecto destino tiene:

- **Node.js 20+** instalado.
- **Tailwind CSS v4** en su `package.json`.
- **Estructura de carpetas** compatible:
  - `src/` para el CSS fuente.
  - `dist/` para el CSS compilado.
  - Raíz para los HTML.

---

## 2. Archivos a copiar

Desde este repo, copia estos archivos al proyecto destino:

| Origen | Destino | Obligatorio |
| :--- | :--- | :--- |
| `templates/404.html` | `<proyecto>/404.html` | ✅ Sí |
| `templates/500.html` | `<proyecto>/500.html` | ⚠️ Opcional |
| `templates/502.html` | `<proyecto>/502.html` | ⚠️ Opcional |
| `templates/503.html` | `<proyecto>/503.html` | ⚠️ Opcional |
| `templates/504.html` | `<proyecto>/504.html` | ⚠️ Opcional |
| `src/input.css` | `<proyecto>/src/input.css` | ✅ Sí |

**Nota:** El `404.html` es el único que Cloudflare Pages detecta
automáticamente. Los demás (500, 502, 503, 504) requieren plan de pago o
un Worker.

---

## 3. Propagar con el script (recomendado)

El script `scripts/propagate.sh` copia automáticamente todas las
plantillas y el `input.css` al proyecto destino.

### 3.1. Dar permisos de ejecución

```bash
cd error-pages-y49uil4r
chmod +x scripts/propagate.sh
```

### 3.2. Ejecutar el script

El script es **robusto**: funciona desde **cualquier directorio** porque
calcula su propia ubicación y la raíz del repo.

**Desde la raíz del repo:**

```bash
cd error-pages-y49uil4r
./scripts/propagate.sh "/ruta/al/proyecto"
```

**Desde el directorio `scripts/`:**

```bash
cd error-pages-y49uil4r/scripts
./propagate.sh "/ruta/al/proyecto"
```

**Desde cualquier lugar (ruta absoluta):**

```bash
/path/to/error-pages-y49uil4r/scripts/propagate.sh "/ruta/al/proyecto"
```

### 3.3. Ejemplo con ruta real

```bash
./scripts/propagate.sh "/home/y49uil4r/Documents/iDOCs/Linux Utility/CODE/STACK.49UIL4R/0.ABOUT ME/SocialMedia/GitHub/y49uil4r (profile)/dash-y49uil4r/"
```

**Nota:** Si la ruta tiene **espacios**, debes usar **comillas** alrededor
de la ruta.

### 3.4. Output esperado

```
============================================================
  Propagating error pages to:
  /ruta/al/proyecto
============================================================

→ Checking project...
  ✓ Project directory exists
  ✓ src/ exists
  ⚠ /ruta/al/proyecto/package.json does not exist
  ⚠ The project may not have Tailwind configured
→ Copying templates...
  ✓ Copied 404.html
  ✓ Copied 500.html
  ✓ Copied 502.html
  ✓ Copied 503.html
  ✓ Copied 504.html
→ Copying src/input.css...
  ✓ Copied src/input.css

✓ Propagation complete!

Next steps:
  1. cd "/ruta/al/proyecto"
  2. npm install
  3. npm run build
  4. grep "text-6xl" dist/output.css
  5. python3 -m http.server 8000
  6. Open http://localhost:8000/404.html

Verification:
  - Check that dist/output.css loads with status 200
  - Check that Lucide icons render
  - Check that the button and link work

Documentation:
  - Follow docs/CHECKLIST.md
  - Update the table in docs/PROPAGATION.md
```

### 3.5. Verificar la propagación

```bash
ls "/ruta/al/proyecto/"
```

**Esperado:**

```
404.html
500.html
502.html
503.html
504.html
src/
```

```bash
ls "/ruta/al/proyecto/src/"
```

**Esperado:**

```
input.css
```

### 3.6. Comportamiento del script

| Situación | Acción del script |
| :--- | :--- |
| **Proyecto no existe** | ❌ Error, sale |
| **`<proyecto>/src/` no existe** | ✅ Lo crea automáticamente |
| **`<proyecto>/package.json` no existe** | ⚠️ Advertencia, continúa |
| **Plantilla no existe en `templates/`** | ⚠️ Advertencia, continúa |
| **`src/input.css` no existe** | ❌ Error, sale |
| **Ruta con espacios** | ✅ Funciona si se usan comillas |
| **Ruta con slash final** | ✅ Normaliza (elimina el slash) |
| **Ejecutado desde cualquier directorio** | ✅ Calcula su propia ubicación |

### 3.7. Solución de problemas

#### Problema: El script no copia nada

**Causa:** Las plantillas no existen en `templates/`.

**Solución:**

```bash
ls -la templates/
```

**Esperado:**

```
templates/
├── 404.html
├── 500.html
├── 502.html
├── 503.html
└── 504.html
```

#### Problema: El script muestra "not found, skipping"

**Causa:** Ejecutaste el script desde `scripts/` con una versión antigua
que no calculaba su ubicación.

**Solución:** Sustituye el script por la versión robusta (la actual).

#### Problema: `No such file or directory`

**Causa:** La ruta del proyecto tiene espacios sin escapar.

**Solución:** Usa comillas:

```bash
./scripts/propagate.sh "/ruta/con espacios/proyecto/"
```

#### Problema: El script no tiene permisos

**Solución:**

```bash
chmod +x scripts/propagate.sh
```

---

## 4. Propagar manualmente (alternativa)

Si prefieres no usar el script:

### Paso 1: Copiar las plantillas

```bash
# Desde error-pages-y49uil4r
cp templates/404.html ~/GitHub/mi-proyecto/
cp templates/500.html ~/GitHub/mi-proyecto/
cp templates/502.html ~/GitHub/mi-proyecto/
cp templates/503.html ~/GitHub/mi-proyecto/
cp templates/504.html ~/GitHub/mi-proyecto/
```

### Paso 2: Copiar el `input.css`

```bash
cp src/input.css ~/GitHub/mi-proyecto/src/
```

### Paso 3: Verificar el `404.html`

Abre `<proyecto>/404.html` y verifica:

- [ ] Ruta del CSS: `dist/output.css` (relativa, sin `/`).
- [ ] Enlaces absolutos: `https://y49uil4r.com`.
- [ ] Scripts de Lucide en `<head>` y al final del `<body>`.
- [ ] Fuentes Inter + JetBrains Mono.
- [ ] Preconnect configurados.
- [ ] Meta tags `noindex, nofollow`.

### Paso 4: Verificar `src/input.css`

Abre `<proyecto>/src/input.css` y verifica:

- [ ] `@import "tailwindcss";` presente.
- [ ] `@source "../*.html";` presente (o `@source "../404.html";`).
- [ ] `@source "../src/**/*.js";` presente.
- [ ] Estilos custom (`body`, `.mono`).

**Nota:** Si el proyecto tiene más HTML (index, 404, 500, etc.), usa
`@source "../*.html";` para cubrirlos todos.

### Paso 5: Build

```bash
cd ~/GitHub/mi-proyecto
npm install
npm run build
```

### Paso 6: Verificar

```bash
grep "text-6xl" dist/output.css
grep "text-7xl" dist/output.css
```

**Esperado:** Ambas devuelven resultados.

### Paso 7: Probar en local

```bash
python3 -m http.server 8000
```

Abrir: `http://localhost:8000/404.html`

---

## 5. Verificar en producción

Después de desplegar, visita una URL inexistente:

```
https://tu-dominio.com/pagina-que-no-existe
```

**Esperado:**

- **Código HTTP:** 404 (verifica en DevTools → Network).
- **Página:** tu `404.html` personalizada.

**Si ves un 404 genérico de Cloudflare** (en lugar del tuyo):

- Verifica que el `404.html` esté en la **raíz del build output**.
- Verifica que el `build output directory` en Cloudflare Pages sea `/`.
- Verifica que el `404.html` esté **commiteado** en el repo.

---

## 6. Proyectos que necesitan el 404

| Proyecto | Estado | Fecha |
| :--- | :--- | :--- |
| `hub-y49uil4r` | ✅ Implementado | 2026-10-15 |
| `dash-y49uil4r` | ✅ Propagado | 2026-10-16 |
| `stub-y49uil4r` | ⏳ Pendiente | — |
| `status-y49uil4r` | ⏳ Pendiente | — |
| `me-y49uil4r` | ⏳ Pendiente | — |
| `port-y49uil4r` | ⏳ Pendiente | — |
| `books-y49uil4r` | ⏳ Pendiente | — |

**Actualiza esta tabla** cuando implementes el 404 en cada proyecto.

---

## 7. Comandos útiles

### Copiar el 404 a otro proyecto

```bash
./scripts/propagate.sh "/ruta/al/proyecto/"
```

### Verificar que las plantillas existen

```bash
ls -la templates/
```

### Verificar que el CSS incluye las clases

```bash
grep -E "text-6xl|text-7xl|mb-12" dist/output.css
```

### Verificar el tamaño del CSS

```bash
ls -lh dist/output.css
```

### Servir localmente

```bash
python3 -m http.server 8000
```

---

## 8. Recursos

- [Cloudflare Pages — Custom 404](https://developers.cloudflare.com/pages/configuration/serving-pages/#custom-404-page)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/icons/)

---

**Fin de la guía.**