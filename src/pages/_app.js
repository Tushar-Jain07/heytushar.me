import Head from 'next/head';
import { Analytics } from '@vercel/analytics/react';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Tushar Jain | Full Stack Developer</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Full Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. Based in Ahmedabad, India. Available for freelance projects and collaborations."
        />
        <meta
          name="keywords"
          content="Tushar Jain, Full Stack Developer, React, Next.js, Node.js, JavaScript, TypeScript, Web Developer, Portfolio, Ahmedabad, India"
        />
        <meta name="author" content="Tushar Jain" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#121212" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://heytushar.me/" />
        <meta property="og:title" content="Tushar Jain | Full Stack Developer" />
        <meta
          property="og:description"
          content="Full Stack Developer specializing in React, Next.js, Node.js, and TypeScript. Building fast, scalable web experiences."
        />
        <meta property="og:image" content="https://heytushar.me/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Tushar Jain Portfolio" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://heytushar.me/" />
        <meta name="twitter:title" content="Tushar Jain | Full Stack Developer" />
        <meta
          name="twitter:description"
          content="Full Stack Developer specializing in React, Next.js, Node.js, and TypeScript. Building fast, scalable web experiences."
        />
        <meta name="twitter:image" content="https://heytushar.me/og-image.png" />
      </Head>
      <Component {...pageProps} />
      {process.env.NEXT_PUBLIC_VERCEL_ENV && <Analytics />}
    </>
  );
}

export default MyApp;