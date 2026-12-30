import localFont from 'next/font/local';
import './globals.css';

const display = localFont({ src: './fonts/display.woff2', weight: '300 800', variable: '--font-funnel-display', display: 'swap' });
const sans = localFont({ src: './fonts/sans.woff2', weight: '300 800', variable: '--font-funnel-sans', display: 'swap' });
const description = 'HI-S Services LLC dispatches for owner-operators and small fleets. We find loads, check brokers, negotiate rates and handle the paperwork. You approve every load.';

export const metadata = {
  title: 'HI-S Services | You run the road, we run the desk',
  description,
  openGraph: { title: 'HI-S Services | Truck dispatch', description, type: 'website' },
};
export const viewport = { themeColor: '#0b6468' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>{children}</body>
    </html>
  );
}
