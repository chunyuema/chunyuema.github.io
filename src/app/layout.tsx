import * as React from 'react';
import './globals.css';

export const metadata = {
  title: 'Personal Site',
  description: 'My personal site and blog',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#09090b] font-mono text-[#F2F0FF] selection:bg-zinc-500/30">
        {children}
      </body>
    </html>
  );
}
