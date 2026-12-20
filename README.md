# Money𐆖 Website

A modern, transparent, and decentralized digital money platform. This website provides real-time exchange rates, audit history, live reserve status, and comprehensive information about Money𐆖, a programmable, privacy-first, and globally accessible digital currency.

## Purpose

The Money𐆖 website is designed to:

- Present live and historical exchange rates for over 150 currencies
- Offer transparent audit records with cryptographic fingerprinting
- Display live reserve status and 1:1 asset backing
- Educate users about Money𐆖, its features, and its decentralized audit model
- Provide clear, accessible documentation and FAQs

## Features

- **Modern UI**: Built with SvelteKit, Tailwind CSS, and TypeScript for a fast, responsive experience
- **Transparency**: Audit history, live reserves, and fingerprint verification
- **Programmable tokens**: Information on smart money flows and token logic
- **Privacy-first**: No surveillance by default, with user sovereignty at the core
- **Global access**: Open to all, with no borders or barriers

## Technologies

- [SvelteKit](https://kit.svelte.dev/) (latest)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [GSAP](https://greensock.com/gsap/) for animations

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

## Cloudflare deployment

The Worker is named `moneyx-web`. For a local deployment, run `npm run build` followed by `npm run deploy`.

In Cloudflare Workers Builds, use `npm run build` as the build command and `npx cf deploy --prebuilt` as the deploy command. The SvelteKit Cloudflare adapter writes the build output consumed by `cf`.

For Preview builds, set the Preview command to `npx cf previews deploy`. This command creates Preview build output before deploying it. Do not add `--prebuilt` to the Preview command when the build command is `npm run build`: that output is marked as a production build and cannot be deployed as a Preview. In Cloudflare's Previews Base build settings, use **Apply to existing Previews** when updating a command for branches that already have a Preview.

## License

This project is licensed under the **Core License**. See the [LICENSE](LICENSE) file for details.
