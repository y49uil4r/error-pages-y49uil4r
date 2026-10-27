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

    echo -e "${BLUE}→ Checking project...${NC}"

    if [ ! -d "$project" ]; then
        echo -e "${RED}Error:${NC} $project does not exist"
        exit 1
    fi
    echo -e "  ${GREEN}✓${NC} Project directory exists"

    if [ ! -d "$project/src" ]; then
        echo -e "  ${YELLOW}⚠${NC} $project/src does not exist"
        echo -e "  ${BLUE}→${NC} Creating $project/src..."
        mkdir -p "$project/src"
        echo -e "  ${GREEN}✓${NC} Created $project/src"
    else
        echo -e "  ${GREEN}✓${NC} src/ exists"
    fi

    if [ ! -f "$project/package.json" ]; then
        echo -e "  ${YELLOW}⚠${NC} $project/package.json does not exist"
        echo -e "  ${YELLOW}⚠${NC} The project may not have Tailwind configured"
    else
        echo -e "  ${GREEN}✓${NC} package.json exists"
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
    echo "  1. cd \"$project\""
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
    echo -e "${BLUE}  Propagating error pages to:${NC}"
    echo -e "  $project"
    echo -e "${BLUE}============================================================${NC}"
    echo ""

    check_project "$project"
    copy_templates "$project"
    copy_css "$project"
    print_next_steps "$project"
}

main "$@"