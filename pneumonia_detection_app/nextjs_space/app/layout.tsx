
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/navbar';

const inter = Inter({ subsets: ['latin'] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: 'PneumoniaAI - Intelligent Chest X-Ray Analysis',
  description: 'Advanced AI-powered pneumonia detection from chest X-rays using deep learning. Accurate, fast, and reliable medical imaging analysis.',
  keywords: 'pneumonia detection, AI, machine learning, chest X-ray, medical imaging, deep learning, healthcare',
  authors: [{ name: 'PneumoniaAI Team' }],
  openGraph: {
    title: 'PneumoniaAI - Intelligent Chest X-Ray Analysis',
    description: 'Advanced AI-powered pneumonia detection from chest X-rays using deep learning.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PneumoniaAI - Intelligent Chest X-Ray Analysis',
    description: 'Advanced AI-powered pneumonia detection from chest X-rays using deep learning.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
            <Navbar />
            <main className="pt-16">
              {children}
            </main>
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
