import Image from 'next/image';

const ImageComponent = () => {
  return (
    <div>
      <Image
        src="/images/image1.jpg"
        srcSet="/images/image1.jpg 480w, /images/image1-large.jpg 1080w"
        sizes="(max-width: 600px) 100vw,
               (max-width: 800px) 50vw,
               33vw"
        loader={({ src, width, quality }) =>
          `https://example.com/${src}?w=${width}&q=${quality}`}
        width={500}
        height={300}
        alt="Image 1"
      />
    </div>
  );
};

export default ImageComponent;
