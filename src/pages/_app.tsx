import type { AppProps } from 'next/app';
import { Image } from 'next/image';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Image
        src="/images/iron-logo.png"
        loader={({ src, width, quality }) => `${src}?w=${width}&q=${quality}`}
        lazy
        srcSet={["/images/iron-logo-small.png 480w", "/images/iron-logo-medium.png 800w", "/images/iron-logo-large.png 1200w"]}
        sizes="(max-width: 600px) 100vw,
               (max-width: 800px) 50vw,
               33vw"
        alt="Iron Logo"
        width={200}
        height={100}
      />
    </>
  );
}

export default MyApp;
