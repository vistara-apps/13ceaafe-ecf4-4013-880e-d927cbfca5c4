import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'COT Signals - Navigate Markets with Sentiment & COT Data',
  description: 'A dashboard for traders to track asset sentiment, analyze COT reports, and receive sentiment-driven trading signals.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-text-primary">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
