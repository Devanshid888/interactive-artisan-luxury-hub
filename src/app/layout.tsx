import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Artisan — Handcrafted Indian Luxury',
  description: 'Discover handcrafted pieces you\'ll love. A curated journey through India\'s finest artisan traditions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
