import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES, SITE_NAME, SITE_URL } from '@/lib/jobs';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — 2026 Freshers, Off-Campus & Tech Jobs`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Verified off-campus drives, fresher tech jobs, paid internships, and remote engineering roles across India.',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — 2026 Freshers, Off-Campus & Tech Jobs`,
    description:
      'Verified off-campus drives, fresher tech jobs, paid internships, and remote engineering roles across India.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${SITE_NAME} — 2026 Off-Campus Drives & Fresher Tech Jobs` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — 2026 Freshers, Off-Campus & Tech Jobs`,
    description:
      'Verified off-campus drives, fresher tech jobs, paid internships, and remote engineering roles across India.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-SGHY9DRXWN" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-SGHY9DRXWN');`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap"
          rel="stylesheet"
        />
        {adsenseClient && (
          <>
            <meta name="google-adsense-account" content={adsenseClient} />
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
              crossOrigin="anonymous"
            />
          </>
        )}
      </head>
      <body>
        <header className="site-header">
          <div className="wrap nav-inner">
            <Link href="/" className="brand">
              <span>&lt;</span>careerpulse<span>/&gt;</span>
            </Link>
            <nav className="nav-links" aria-label="Primary navigation">
              <Link href="/">Home</Link>
              {CATEGORIES.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}/`}>
                  {c.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="wrap">{children}</main>

        <footer className="site-footer">
          <div className="wrap footer-inner">
            <span>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</span>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/about/">About</Link>
              <Link href="/contact/">Contact</Link>
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <Link href="/terms-conditions/">Terms &amp; Conditions</Link>
              <Link href="/disclaimer/">Disclaimer</Link>
              <Link href="/editorial-policy/">Editorial Policy</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
