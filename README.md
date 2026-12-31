# CertWinX Studio

## Preview

Use Node.js 22.9+ or 24. On Windows, extract the ZIP and run Start-Windows.cmd. Leave its terminal open and visit http://127.0.0.1:8126. On macOS or Linux, run node server.mjs from the extracted folder. A static preview works without npm packages. The browser needs a web server because links start at the domain root.

## Editing and deployment

The ZIP includes the prebuilt dist folder and the code that generates it. From this folder run npm ci, npm run build, node test.mjs and npm start. The build regenerates dist, so edit build.mjs, public/studio.css, public/studio.js and the data modules instead of editing generated files. The gallery concepts use original generated artwork. They do not represent client contracts or live shops. Review the supplied prices and service scope before public use.

Use the whole project root with Vercel. Use the Other preset, npm run build and output directory dist. Keep api/contact.js in the root api directory. The static folder alone serves page content but cannot deliver enquiries. The supplied local server binds to localhost for preview, not public hosting.

## Email

Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM and MAIL_TO in the hosting provider's server-side environment. Use a verified sender. Default recipient is info@certwinx.com. Port 587 uses STARTTLS, port 465 uses implicit TLS. For local SMTP testing after npm ci, copy .env.example to .env and run node --env-file=.env server.mjs. Never place secrets in public or dist. No leads are stored in a database or localStorage. SMTP acceptance does not prove inbox delivery. Missing configuration returns HTTP 503. Rate limiting is local to each running function instance.

## Scope

The latest supplied ZIP contained a compiled React site. The new public website uses generated HTML with local styles, font, JavaScript, Canvas 2D effects and CSS 3D perspective. There is no blocking intro on the homepage. The opening uses a CSS 3D laptop and keyboard with three switchable responsive concept sites, animated particles, an exploded view of the layout and a scroll-controlled mobile transition. The landscape portal now appears in the finale. Scroll to reveal an interactive gallery, wireframe sequence, headphone product concept, live Three.js metal sculpture and closing portal. The product illustration uses a composited image, while the metal sculpture is rendered as 3D geometry. A vector alternative is used when WebGL cannot start. Footer motion control applies to the studio animations. Inherited graphics experiments have their own controls.

The supplied production bundles in public/assets power secondary routes such as the lab, city, utilities, legacy work and software demos. build.mjs replaces the old global loader and layout in the generated bundle only. They are compiled assets, not recovered editable React source. Keep their hashes stable unless updating the adapter. The old admin and client portals are not public routes in this edition. The 15 inherited utilities include guided or local fallback experiences. No external AI service has been added.

## Checks

The local build test scans generated markup for missing local href and src destinations. It also tests invalid email, missing configuration and simulated SMTP acceptance and rejection without sending messages.

Chromium viewport checks covered 320, 390, 768, 1024 and 1440 px widths for the homepage. Representative flows included mobile navigation, responsive design stages, product style switching, sample bag, search, plan comparison, monthly and one-time estimate totals, form prefill and unconfigured mail handling. Representative inherited pages were opened, including the CRM demo and fluid lab. These checks do not verify every interactive control, external social account, physical mobile hardware, Safari, production hosting or real mail delivery.

## Cinematic edition

Edit opening.mjs, live.mjs, sequences.mjs, public/cinema.css and public/cinema.js for the homepage story. The bundled Three.js sculpture in public/metal-bundle.js is ready for deployment. To change its geometry or shader, edit metal.js, run npm install --no-save three@0.169.0 esbuild@0.28.2, then npx esbuild metal.js --bundle --format=esm --minify --outfile=public/metal-bundle.js and npm run build. The scene loads close to the viewport. No remote font or graphics CDN is needed on the homepage.

The motion preview HTML is a standalone homepage for testing local interactions. Its navigation stays within the preview and the other routes require the complete project. The updated homepage was checked in Chromium with desktop and narrow viewports. The smoke-like pointer trail uses pooled, fading light particles. Artwork for the portal and product was generated for the concepts. Rendering speed varies by device. The pause option and OS reduced-motion preference provide an alternative.

## Immersive edition

Select one of the three cover thumbnails. Scroll to separate the screen into design layers and reassemble it as a phone. Play tour runs a guided scroll of approximately 69 seconds, interrupted by touch, wheel, keyboard or Stop tour. Pause effects provides a quieter alternative. The seven service cards respond to horizontal swipes, the arrows, and vertical scrolling.

The live editor uses local DOM updates to preview your chosen text, art, type and layout. The full project pre-fills the enquiry form using the choices as URL parameters. Only enter public creative information in this design brief. The standalone preview shows a local summary instead. The brief is not a submitted enquiry until the full form is sent.

New checks include desktop and mobile Chromium layouts, design selection, guided motion, service navigation and brief handoff from editor to contact. The browser preview is not a production deployment.
