# FIDDO Technology – Website

Website for FIDDO Technology: hosting, domains, web design, Google Suite, and IT services. Built with React, Vite, TypeScript, and Tailwind CSS. Integrates with WHMCS for billing and support.

## Local development

**Requirements:** Node.js and npm.

```sh
# Install dependencies
npm install

# Start dev server (React app on http://localhost:8080)
npm run dev
```

See `README_CONTACT_FORM.md` for contact page (static; mailto + WHMCS support ticket). See `PRODUCTION.md` for deployment.

## Build

```sh
npm run build
```

Output is in `dist/`. Upload the contents of `dist/` to your document root; keep the `/billing/` folder (WHMCS) intact.

## Tech stack

- Vite, React, TypeScript
- Tailwind CSS, shadcn/ui
- React Router

## Links

- [Production deployment](PRODUCTION.md)
- [Contact form setup](README_CONTACT_FORM.md)
- [WHMCS API setup](../WHMCS_API_SETUP.md)
