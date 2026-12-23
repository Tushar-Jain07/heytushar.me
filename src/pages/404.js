import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Custom404() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Head>
        <title>404 — Page Not Found | Tushar Jain</title>
      </Head>
      <div className="min-h-screen w-full bg-background text-text-primary flex items-center justify-center p-4">
        <div className={`glass-card px-8 py-12 md:px-14 md:py-16 max-w-lg w-full mx-auto text-center transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-8xl md:text-9xl font-bold mb-4 text-accent">
            404
          </h1>
          <p className="text-2xl font-semibold text-text-primary mb-2">Page not found</p>
          <p className="text-text-secondary mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/#about"
              className="bg-accent text-background font-semibold px-8 py-3 rounded-xl hover:bg-accent-hover transition-colors"
            >
              Go Home
            </Link>
            <Link
              href="/#contact"
              className="bg-[#2b2b2c] text-text-primary border border-cardBorder px-8 py-3 rounded-xl hover:border-accent hover:text-accent transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}