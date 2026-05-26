# Actus Verto – Next.js Website

A full Next.js 14 website for Actus Verto built with the App Router and CSS Modules.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Pages

| Route | Description |
|---|---|
| `/` | Homepage |
| `/services` | All services with detailed descriptions |
| `/sectors` | All 5 sectors with alternating split layout |
| `/thinking` | Insights, reports and case studies |
| `/who-we-are` | Story, values, team and offices |
| `/contact` | Contact form and office details |

## Project Structure

```
src/
  app/           # Next.js App Router pages
  components/    # Reusable React components
  lib/data.ts    # All site content (services, sectors, insights, team)
```

## Customisation

- **Content**: Edit `src/lib/data.ts` to update services, sectors, insights, team members and case studies.
- **Brand colours**: Defined as CSS variables in `src/app/globals.css`.
- **Images**: Currently using Unsplash placeholder URLs. Replace with actual photography in `src/lib/data.ts` and component files.
- **Logo**: The AV mark is an inline SVG in `src/components/AVLogo.tsx`. Replace polygon colours/coordinates or swap for an `<img>` tag once final artwork is ready.

## Deployment

This project can be deployed to:
- **Vercel** (recommended): Connect the repo and deploy in one click.
- **Netlify**: Run `npm run build` and deploy the `.next` output.
- **Any Node.js host**: Run `npm start` after building.

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- CSS Modules
- Google Fonts (Lato + Open Sans via `next/font`)
- Next.js Image optimisation
