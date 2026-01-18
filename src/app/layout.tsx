import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import { InscriptionsProvider } from '@/context/inscriptions-context';
import { AuthProvider } from '@/context/auth-context';
import { EventProvider } from '@/context/event-context';
import { AnnouncementsProvider } from '@/context/announcements-context';
import { ProjectsProvider } from '@/context/projects-context';
import { WinnersProvider } from '@/context/winners-context';
import { TeamsProvider } from '@/context/teams-context';

export const metadata: Metadata = {
  title: 'Hackathon CFI-CIRAS',
  description: 'Le site immersif et premium du Hackathon CFI-CIRAS.',
  keywords: 'hackathon, innovation, technologie, programmation, CFI, CIRAS, développement',
  authors: [{ name: 'CFI-CIRAS' }],
  openGraph: {
    title: 'Hackathon CFI-CIRAS 2026',
    description: 'Rejoignez les esprits les plus innovants pour construire l\'avenir de la technologie.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hackathon CFI-CIRAS 2026',
    description: 'Rejoignez les esprits les plus innovants pour construire l\'avenir de la technologie.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <head>
        {/* Optimisations de performance critiques */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* Chargement optimisé des polices */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Orbitron:wght@400;700&family=Fira+Code&display=swap"
          rel="stylesheet"
          media="print"
          onload="this.media='all'"
        />
        <noscript>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Orbitron:wght@400;700&family=Fira+Code&display=swap" rel="stylesheet" />
        </noscript>

        {/* Préchargement des ressources critiques */}
        <link rel="preload" href="/favicon.ico" as="image" />
        <link rel="modulepreload" href="/_next/static/chunks/webpack.js" />

        {/* Optimisations pour les navigateurs modernes */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* Préchargement des pages importantes */}
        <link rel="prefetch" href="/results" />
        <link rel="prefetch" href="/#about" />
        <link rel="prefetch" href="/#prizes" />
        <link rel="prefetch" href="/#contact" />
      </head>
      <body className={cn("font-body antialiased", "min-h-screen bg-background")}>
        <AuthProvider>
          <EventProvider>
            <InscriptionsProvider>
              <AnnouncementsProvider>
                <ProjectsProvider>
                  <WinnersProvider>
                    <TeamsProvider>
                      {children}
                    </TeamsProvider>
                  </WinnersProvider>
                </ProjectsProvider>
              </AnnouncementsProvider>
            </InscriptionsProvider>
          </EventProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
