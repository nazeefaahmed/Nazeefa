import { IDENTITY, NAME, TAGLINE } from '../lib/site';

export const metadata = {
  title: `${NAME} · Multimedia Journalist & Producer`,
  description: `${IDENTITY} ${TAGLINE}`,
  metadataBase: new URL('https://nazeefaahmed.com'),
  openGraph: {
    title: NAME,
    description: TAGLINE,
    url: 'https://nazeefaahmed.com',
    siteName: NAME,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: NAME,
    description: TAGLINE
  }
};

import './globals.css';
import { ThemeProvider } from '../components/theme-provider';
import LayoutWrapper from '../components/layout-wrapper';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'light';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })();
            `
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
