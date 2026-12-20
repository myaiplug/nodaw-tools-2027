import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NoDAW Tools — Free Browser Audio Tools',
  description:
    'Professional free online audio tools: convert, trim, effects, vocal isolate, karaoke, mastering. All free. All browser-based. Powered by NoDAW.',
  openGraph: {
    title: 'NoDAW Tools — Free Browser Audio Tools',
    description:
      'Professional free online audio tools. All free. All browser-based.',
    url: 'https://nodawtools.netlify.app',
    siteName: 'NoDAW Tools',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
