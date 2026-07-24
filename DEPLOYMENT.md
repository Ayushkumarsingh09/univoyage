# UniVoyage — Hostinger Deployment Guide

## Prerequisites
- Node.js 20+ installed locally
- Hostinger shared hosting account with a domain
- FTP access or Hostinger File Manager

## Build Locally

```bash
npm install
npm run build
```

The static site outputs to `dist/`.

## Deploy to Hostinger

### Option 1: File Manager
1. Log in to Hostinger hPanel
2. Open **File Manager** → `public_html`
3. Delete default files (index.html, etc.) if present
4. Upload **all contents** of the `dist/` folder to `public_html`
5. Ensure `.htaccess` is uploaded (enable "Show hidden files")

### Option 2: FTP
1. Connect via FileZilla using FTP credentials from hPanel
2. Upload `dist/` contents to `public_html/`

### Option 3: Git Deploy (if available)
1. Push repo to GitHub
2. Use Hostinger Git integration to deploy
3. Set build command: `npm run build`
4. Set output directory: `dist`

## Environment Configuration

Copy `.env.example` to `.env` before building for production values:

```env
PUBLIC_SITE_URL=https://yourdomain.com
PUBLIC_GA_ID=G-XXXXXXXXXX
PUBLIC_GTM_ID=GTM-XXXXXXX
NEWSLETTER_PROVIDER=mailchimp
MAILCHIMP_API_KEY=your_key
MAILCHIMP_LIST_ID=your_list
CONTACT_WEBHOOK_URL=https://your-form-endpoint.com
```

Rebuild after changing environment variables.

## Newsletter Integration

### Mailchimp
Set `NEWSLETTER_PROVIDER=mailchimp` and configure API keys. For static hosting, use Mailchimp embedded form or a serverless function/webhook.

### Brevo (Sendinblue)
Set `NEWSLETTER_PROVIDER=brevo` with API key and list ID.

### ConvertKit
Set `NEWSLETTER_PROVIDER=convertkit` with API key and form ID.

**Note**: On pure static hosting, connect newsletter forms to provider embed URLs or use services like Formspree/Web3Forms as webhook endpoints.

## Contact Form
Set `CONTACT_WEBHOOK_URL` to a form handler:
- [Formspree](https://formspree.io)
- [Web3Forms](https://web3forms.com)
- Hostinger email forwarding script

## Google Search Console
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your domain property
3. Verify via DNS TXT record (recommended) or HTML file upload
4. Submit sitemap: `https://yourdomain.com/sitemap-index.xml`

## Google Analytics
1. Create GA4 property at [Google Analytics](https://analytics.google.com)
2. Copy Measurement ID (G-XXXXXXXXXX)
3. Set `PUBLIC_GA_ID` in `.env` and rebuild
4. Add GA script to `SEOHead.astro` if not already present

## Google Tag Manager
1. Create container at [tagmanager.google.com](https://tagmanager.google.com)
2. Set `PUBLIC_GTM_ID` in environment
3. Add GTM snippet to site head

## Future AdSense Preparation
1. Ensure site has 20+ high-quality pages (✓ 100+ articles)
2. Complete legal pages: Privacy, Terms, Disclaimer (✓)
3. Add About, Contact, Editorial Policy (✓)
4. Ensure mobile-friendly design (✓)
5. Achieve good Core Web Vitals
6. Apply at [Google AdSense](https://www.google.com/adsense) after 2–4 weeks of live traffic
7. Do NOT add ad code until approved

## Performance Checklist
- ✓ Static site generation (Astro)
- ✓ Image lazy loading
- ✓ Font preconnect
- ✓ HTML compression
- ✓ .htaccess caching and gzip
- ✓ Minimal JavaScript

## SSL
Enable free SSL in Hostinger hPanel → SSL → Install Let's Encrypt.

## Troubleshooting
- **404 on routes**: Ensure `.htaccess` rewrite rules are active
- **Styles missing**: Verify all `dist/_astro/` files uploaded
- **Images not loading**: Check Unsplash URLs are accessible
