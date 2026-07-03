import { useImageLoader } from '../hooks/useImageLoader';
import type { AppProps } from 'next/app';

function MyApp({ Component, pageProps }: AppProps) {
  const { loading, error } = useImageLoader('path_to_your_image');

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <Component {...pageProps} />;
}

export default MyApp;