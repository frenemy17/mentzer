import Image from 'next/image';

const ImageComponent = ({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      loader={({ src, width, quality }) =>
        `/${src}?w=${width}&q=${quality}`
      }
      srcSet={[480, 768, 1024].map((width) => `${src}?w=${width}`).join(', ')}
      sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
    />
  );
};

export default ImageComponent;
