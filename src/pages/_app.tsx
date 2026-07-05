import Image from 'next/image';

export default function App({ Component, pageProps }) {
  return (
    <div>
      <Image src="/image.jpg" alt="Image" srcSet={["/image-small.jpg 480w", "/image-medium.jpg 800w", "/image-large.jpg 1080w"]} />
      <Component {...pageProps} />
    </div>
  );
}