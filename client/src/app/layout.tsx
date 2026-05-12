
'use client';

import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/layout/Navbar';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      {/* 
        The LanguageProvider now wraps the entire application.
        The `language` state is managed within the provider.
        The `Header` and page components will consume this state from the context.
      */}
      <LanguageWrapper>{children}</LanguageWrapper>
    </LanguageProvider>
  );
}

// We need a sub-component to access the context to get the language for the <html> tag.
function LanguageWrapper({ children }: { children: React.ReactNode }) {
  // This is a dummy component to illustrate context usage. The real logic is in the pages.
  // The actual language for the `<html>` tag will be handled within the context-aware components.
  // For simplicity, we'll keep the `lang` attribute on `html` managed at a higher level if needed,
  // but the UI text will be driven by the context.
  
  return (
    <html lang="en" className="dark">
      <head>
        <title>YieldX</title>
        <meta name="description" content="AI-powered crop analysis and yield prediction." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased',
          'min-h-screen bg-background font-sans'
        )}
      >
        {/* <Header /> */}
        <Navbar />
        <main>{children}</main>
        <Toaster />
        
      </body>
    </html>
  );
}
