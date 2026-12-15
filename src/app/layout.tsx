import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Cloudinary Folder Copier | Seamless Asset Transfer',
  description: 'An elegant and efficient tool to transfer full folders and their contents between Cloudinary accounts seamlessly.',
  keywords: ['Cloudinary', 'Asset Transfer', 'Folder Copy', 'Tool', 'Web App', 'SEO Optimized'],
  openGraph: {
    title: 'Cloudinary Folder Copier | Seamless Asset Transfer',
    description: 'An elegant and efficient tool to transfer full folders and their contents between Cloudinary accounts seamlessly.',
    url: 'https://cloudinarycopier.gulfaam.dev',
    siteName: 'Cloudinary Copier',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloudinary Folder Copier | Seamless Asset Transfer',
    description: 'An elegant and efficient tool to transfer full folders and their contents between Cloudinary accounts seamlessly.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-black selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
