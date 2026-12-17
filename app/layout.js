import './globals.css';
export const metadata = { metadataBase: new URL('https://kanvazhotelbali.vercel.app'), title: { default: 'Kanvaz Resort Seminyak, steps from the beach in Bali', template: '%s, Kanvaz Resort Seminyak' }, description: 'A 147-room lifestyle resort on Jl. Petitenget in Seminyak, with a 110-metre lagoon pool, a rooftop cinema, a spa and an art studio.', openGraph: { title: 'Kanvaz Resort Seminyak', description: 'Your home, far from home. Steps from the beach in Seminyak, Bali.', images: [{ url: '/share.jpg', width: 1200, height: 630 }], type: 'website' } };
export const viewport = { themeColor: '#F4F2EA', width: 'device-width', initialScale: 1 };
export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><head><link rel="preload" href="/fonts/federo.woff2" as="font" type="font/woff2" crossOrigin="" /><link rel="preload" href="/fonts/hanken.woff2" as="font" type="font/woff2" crossOrigin="" /><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('fx');if(!location.hash)history.scrollRestoration='manual'" }} /></head><body>{children}</body></html>;
}
