# Checklist de propagación

Usa este checklist cada vez que propagues las páginas de error en un
nuevo proyecto.

**Última actualización:** 2026-10-16

---

## Proyecto: `_______________________`

**Fecha:** `_______________________`

**Responsable:** `_______________________`

---

## 1. Archivos copiados

- [ ] `404.html` copiado en la raíz del proyecto.
- [ ] `500.html` copiado en la raíz (opcional).
- [ ] `502.html` copiado en la raíz (opcional).
- [ ] `503.html` copiado en la raíz (opcional).
- [ ] `504.html` copiado en la raíz (opcional).
- [ ] `src/input.css` copiado en `<proyecto>/src/`.
- [ ] `package.json` configurado con Tailwind v4.

---

## 2. Verificaciones en `404.html`

### 2.1. Ruta del CSS

- [ ] La ruta es `dist/output.css` (relativa).
- [ ] **NO** tiene `/` inicial.

```html
<!-- ✅ Correcto -->
<link rel="stylesheet" href="dist/output.css">

<!-- ❌ Incorrecto -->
<link rel="stylesheet" href="/dist/output.css">
```

### 2.2. Enlaces absolutos

- [ ] `href="https://y49uil4r.com"` en el botón.
- [ ] `href="mailto:hello@y49uil4r.com"` en el link.
- [ ] `href="https://y49uil4r.com/LICENSE"` en el footer.
- [ ] `href="https://y49uil4r.com/LICENSE-CONTENT"` en el footer.

### 2.3. Scripts

- [ ] `<script src="https://unpkg.com/lucide@latest"></script>` en el `<head>`.
- [ ] `<script>lucide.createIcons();</script>` al final del `<body>`.

### 2.4. Fuentes

- [ ] Inter cargada desde Google Fonts.
- [ ] JetBrains Mono cargada desde Google Fonts.

### 2.5. Preconnect

- [ ] `https://fonts.googleapis.com`.
- [ ] `https://fonts.gstatic.com` con `crossorigin`.
- [ ] `https://unpkg.com`.

### 2.6. Meta tags

- [ ] `<meta charset="UTF-8">`.
- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
- [ ] `<meta name="robots" content="noindex, nofollow">`.
- [ ] `<title>` descriptivo.

---

## 3. Verificaciones en `src/input.css`

- [ ] `@import "tailwindcss";` presente.
- [ ] `@source "../404.html";` presente.
- [ ] `@source "../index.html";` presente (u otros HTML).
- [ ] Estilos custom (`body`, `.mono`) presentes.

---

## 4. Verificaciones en `package.json`

- [ ] `"build:css"` con `npx @tailwindcss/cli`.
- [ ] `"build"` con `npm run build:css`.
- [ ] `@tailwindcss/cli` en `devDependencies`.
- [ ] `tailwindcss` en `devDependencies`.

---

## 5. Build

- [ ] `npm install` ejecutado sin errores.
- [ ] `npm run build` ejecutado sin errores.
- [ ] `dist/output.css` generado.
- [ ] Tamaño de `dist/output.css` entre 15-20 KB.

```bash
grep "text-6xl" dist/output.css   # Debe devolver resultado
grep "text-7xl" dist/output.css   # Debe devolver resultado
```

---

## 6. Pruebas en local

- [ ] `python3 -m http.server 8000` ejecutado.
- [ ] `http://localhost:8000/404.html` se ve correctamente.
- [ ] CSS carga con status 200 en DevTools.
- [ ] Icono Lucide renderizado.
- [ ] Botón "Back to the hub" funciona.
- [ ] Link "Report a broken link" funciona.
- [ ] Footer con licencias visible.

---

## 7. Pruebas en producción

Después del deploy:

- [ ] Visitar `https://tu-dominio.com/pagina-que-no-existe`.
- [ ] Verificar que devuelve **404** en DevTools → Network.
- [ ] Verificar que se ve el `404.html` personalizado.
- [ ] Verificar que el botón funciona.
- [ ] Verificar que el link funciona.

---

## 8. Documentación

- [ ] Añadir el proyecto a la tabla del `PROPAGATION.md`.
- [ ] Actualizar la fecha.
- [ ] Hacer commit: `docs: propagate error pages to <proyecto>`.

---

## 9. Notas

```
_____________________________________________________________

_____________________________________________________________

_____________________________________________________________
```

---

## 10. Firma

**Completado por:** `_______________________`

**Fecha:** `_______________________`

---

**Fin del checklist.**
```

---

## 4. `scripts/propagate.sh`

```bash
#!/bin/bash

# ============================================================
# Propagate error pages to a project
# ============================================================
# Copyright (c) 2026 y49uil4r. All Rights Reserved.
# Code licensed under MIT.
# ============================================================

set -e

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# ============================================================
# Configuration
# ============================================================
TEMPLATES=("404.html" "500.html" "502.html" "503.html" "504.html")
CSS_SOURCE="src/input.css"

# ============================================================
# Functions
# ============================================================
usage() {
    echo -e "${BLUE}Usage:${NC} ./propagate.sh <project-path>"
    echo ""
    echo -e "${BLUE}Example:${NC}"
    echo "  ./propagate.sh ~/GitHub/stub-y49uil4r"
    echo "  ./propagate.sh /path/to/project"
    exit 1
}

check_project() {
    local project="$1"

    if [ ! -d "$project" ]; then
        echo -e "${RED}Error:${NC} $project does not exist"
        exit 1
    fi

    if [ ! -d "$project/src" ]; then
        echo -e "${YELLOW}Warning:${NC} $project/src does not exist"
        echo "  Creating $project/src..."
        mkdir -p "$project/src"
    fi

    if [ ! -f "$project/package.json" ]; then
        echo -e "${YELLOW}Warning:${NC} $project/package.json does not exist"
        echo "  The project may not have Tailwind configured."
    fi
}

copy_templates() {
    local project="$1"

    echo -e "${BLUE}→ Copying templates...${NC}"

    for template in "${TEMPLATES[@]}"; do
        if [ -f "templates/$template" ]; then
            cp "templates/$template" "$project/"
            echo -e "  ${GREEN}✓${NC} Copied $template"
        else
            echo -e "  ${YELLOW}⚠${NC} $template not found, skipping"
        fi
    done
}

copy_css() {
    local project="$1"

    echo -e "${BLUE}→ Copying src/input.css...${NC}"

    if [ -f "$CSS_SOURCE" ]; then
        cp "$CSS_SOURCE" "$project/src/"
        echo -e "  ${GREEN}✓${NC} Copied src/input.css"
    else
        echo -e "  ${RED}✗${NC} $CSS_SOURCE not found"
        exit 1
    fi
}

print_next_steps() {
    local project="$1"

    echo ""
    echo -e "${GREEN}✓ Propagation complete!${NC}"
    echo ""
    echo -e "${BLUE}Next steps:${NC}"
    echo "  1. cd $project"
    echo "  2. npm install"
    echo "  3. npm run build"
    echo "  4. grep \"text-6xl\" dist/output.css"
    echo "  5. python3 -m http.server 8000"
    echo "  6. Open http://localhost:8000/404.html"
    echo ""
    echo -e "${BLUE}Verification:${NC}"
    echo "  - Check that dist/output.css loads with status 200"
    echo "  - Check that Lucide icons render"
    echo "  - Check that the button and link work"
    echo ""
    echo -e "${BLUE}Documentation:${NC}"
    echo "  - Follow docs/CHECKLIST.md"
    echo "  - Update the table in docs/PROPAGATION.md"
    echo ""
}

# ============================================================
# Main
# ============================================================
main() {
    local project="$1"

    if [ -z "$project" ]; then
        usage
    fi

    echo -e "${BLUE}============================================================${NC}"
    echo -e "${BLUE}  Propagating error pages to:${NC} $project"
    echo -e "${BLUE}============================================================${NC}"
    echo ""

    check_project "$project"
    copy_templates "$project"
    copy_css "$project"
    print_next_steps "$project"
}

main "$@"
```

---

## 5. Cómo usar el script

### 5.1. Dar permisos de ejecución

```bash
cd ~/GitHub/error-pages-y49uil4r
chmod +x scripts/propagate.sh
```

### 5.2. Ejecutar

```bash
./scripts/propagate.sh ~/GitHub/stub-y49uil4r
```

**Resultado esperado:**

```
============================================================
  Propagating error pages to: /home/y49uil4r/GitHub/stub-y49uil4r
============================================================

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
  1. cd /home/y49uil4r/GitHub/stub-y49uil4r
  2. npm install
  3. npm run build
  4. grep "text-6xl" dist/output.css
  5. python3 -m http.server 8000
  6. Open http://localhost:8000/404.html
...
```

---

## 6. Estructura final del repo

```
error-pages-y49uil4r/
├── README.md
├── LICENSE
├── LICENSE-CONTENT
├── .gitignore
├── package.json
├── package-lock.json
├── node_modules/
├── src/
│   └── input.css
├── dist/
│   └── output.css
├── templates/
│   ├── 404.html
│   ├── 500.html
│   ├── 502.html
│   ├── 503.html
│   └── 504.html
├── docs/
│   ├── PROPAGATION.md
│   ├── CUSTOMIZATION.md
│   └── CHECKLIST.md
└── scripts/
    └── propagate.sh
```

---

## 7. Próximos pasos

1. **Crear los archivos** en el repo.
2. **Dar permisos** al script: `chmod +x scripts/propagate.sh`.
3. **Probar el script** con un proyecto de prueba.
4. **Hacer commit:**
   ```bash
   git add .
   git commit -m "docs: add propagation, customization, and checklist guides + propagate script"
   git push origin main
   ```
