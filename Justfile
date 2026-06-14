default:
    @just --list

# Start Astro development server
dev:
    npm run dev

# Build the Astro site for production
build:
    npm run build

# Preview the built production site
preview:
    npm run preview

# Validate generated HTML
html-validate:
    html-validate "dist/**/*.html"

# Run Lychee link checker
link-check:
    lychee --no-progress dist/

# Run full verification suite (build and check output)
verify: build html-validate link-check
