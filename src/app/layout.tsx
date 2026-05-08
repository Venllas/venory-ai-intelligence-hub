import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import AgentPlaceholder from '@/components/ui/AgentPlaceholder';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Portfolio | Web Software Designer',
  description: 'Portafolio profesional de desarrollo web y diseño UX/UI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navbar />
        {children}
        <AgentPlaceholder />
      </body>
    </html>
  );
}
