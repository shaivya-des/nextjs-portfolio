import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shaivya Shashwat — Product Designer',
  description: 'Product designer crafting thoughtful enterprise experiences, scalable design systems, and AI-powered products.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
