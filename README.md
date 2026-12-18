# Dad's Car Spa — Thane

A mobile-first Next.js App Router site concept for Dad's Car Spa in Thane, Maharashtra. It has no backend, database, or authentication and exports to static HTML, CSS, JavaScript, and assets.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Studio details

Edit [`config.ts`](./config.ts) for the business identity, contact and WhatsApp numbers, address, map, opening hours, services, photos, reviews, FAQs, and social links. The phone number comes from the details supplied for the studio.

- The address and map pin now match the Google Maps location supplied for the studio. Confirm the reverse-geocoded street address before publishing.
- Update `websiteUrl` to the studio's official domain when available.
- The two workshop photos supplied for the proposal are in `public/images/`. Replace them with approved, higher-resolution studio photos if needed.
- Only the two reviews supplied for this concept are included. Reviews stay hidden until three genuine reviews are available; add them to `config.ts` to display the section.
- Add the studio's real opening hours and social URLs in `config.ts` before launch.

All booking and service-enquiry links open WhatsApp with a pre-filled message containing the business name and, where relevant, the selected service. Phone links use `tel:`.

## Validate and export

```bash
npm run lint
npm run build
```

`npm run build` (or `npm run export`) creates the static site in `out/`. Next Image is configured for static output, and supplied studio photos are resized and compressed as WebP.

## Cloudflare Pages

Set the build command to `npm run build` and the build output directory to `out`. No server runtime or additional environment variables are required.
