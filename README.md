# PcPeach AI

A responsive company website for marketing PcPeach's AI agents. Built with Vite, React, TypeScript, Tailwind CSS, React Router and Lucide. GSAP animates the hero text, and Framer Motion handles interface transitions with reduced-motion support.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

On Windows PowerShell, use `npm.cmd install` and `npm.cmd run dev` if PowerShell blocks `npm.ps1`. Open the URL Vite prints in the terminal.

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
├── assets/              # Hero artwork
├── components/
│   ├── layout/          # Navbar, footer, page container
│   ├── agents/          # Reusable agent cards
│   └── ui/              # Buttons, section headings
├── data/                # Agent and site content
├── pages/               # Route-level pages
├── sections/            # Homepage sections
├── styles/              # Global Tailwind and CSS
├── types/               # Shared TypeScript types
├── App.tsx
└── main.tsx
```

## Update the agent catalogue
Edit `src/data/agents.ts`. The current entries are sample content to demonstrate the layout, not claims about PcPeach's existing products. Replace them with your real agent names, capabilities, descriptions, demos and pricing before publishing.

## Hero photography

- [Team photo by Vitaly Gariev](https://unsplash.com/photos/team-collaborating-around-a-computer-in-an-office-UikYLDQj9_I)
- [Desk photo by Sincerely Media](https://unsplash.com/photos/a-hand-holding-a-pen-over-a-notebook-9z6GMJpI4sc)
- [Sales photo by LinkedIn Sales Solutions](https://unsplash.com/photos/two-women-sitting-at-a-table-looking-at-a-computer-screen-46bom4lObsA)
- [Operations photo by Scott Graham](https://unsplash.com/photos/person-holding-pencil-near-laptop-computer-5fNmWej4tAA)

The photos are served from `src/assets/` under the [Unsplash License](https://unsplash.com/license).

## Before production
- Add PcPeach's approved logo and favicon.
- Replace sample agent content and category labels.
- Set `VITE_CONTACT_EMAIL` to the team's public inbox to prefill the recipient when a visitor selects **Send brief**. Visitors can also copy the brief.
- Add real product demo links, privacy policy, terms and analytics.
- Configure your production domain and hosting.
"# pcpeachai" 
