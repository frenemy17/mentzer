import useImageLoader from '../hooks/useImageLoader';
import ImageComponent from '../components/ImageComponent';

function App({ Component, pageProps }) {
  const { loading, imageLoaded, handleImageLoad } = useImageLoader();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <ImageComponent onImageLoad={handleImageLoad} />
      <Component {...pageProps} />
    </div>
  );
}

export default App;