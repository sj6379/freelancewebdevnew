# Freelance Web Developer – Portfolio Site

This is a single-page, responsive marketing site for a freelance web developer. It is built with semantic HTML, modern CSS, and vanilla JavaScript, and can be deployed to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Features

- **Hero section** with clear positioning, call-to-action buttons, and key meta info.
- **Services** section highlighting core offerings.
- **Selected work** section summarizing recent projects.

- **Contact form** with client-friendly fields and basic front-end validation.
- **Responsive layout** for mobile, tablet, and desktop.

## Getting started

1. **Install a simple static server (optional but recommended)**

   If you have Node.js installed:

   ```bash
   cd "Freelance web dev"
   npm install serve --save-dev
   ```

2. **Run the site locally**

   ```bash
   cd "Freelance web dev"
   npx serve .
   ```

   Then open the printed URL in your browser (for example `http://localhost:3000`).

3. **Or open directly from the file system**

   You can also open `index.html` directly in your browser without a server, though some features (like smooth scrolling offsets) behave more consistently via a local server.

## Customization

- **Name & city**
  - Update the logo text, hero copy, and location in `index.html`.
- **Stack & services**
  - Adjust the "Core stack" line and the services copy in `index.html`.
- **Projects**
  - Replace the placeholder projects in the "Selected work" section in `index.html` with your real projects.
- **Contact details**
  - Replace `you@example.com` in `index.html` with your real email address.
  - The form currently shows a success message only on the front end; you can plug it into a service like Formspree, Getform, or a custom backend by adding a real `action` URL to the `<form>` element.

## Deployment

Because this is a static site, you can:

- Drag and drop the folder into a service like Netlify.
- Use GitHub Pages by pushing the files into a repository and enabling Pages.
- Use Vercel by importing the project and selecting this folder as the root.

No build step is required; `index.html`, `styles.css`, and `script.js` are ready to serve as-is.

