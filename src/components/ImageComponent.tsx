import Image from 'next/image';

const ImageComponent = () => {
  return (
    <>
      <Image
        src="/image.jpg"
        alt="Image"
        width={400}
        height={300}
        loading="lazy"
        srcSet={["/image-small.jpg 300w", "/image-medium.jpg 600w", "/image-large.jpg 1200w"]}
        sizes="(max-width: 600px) 100vw,
               (max-width: 1200px) 50vw,
               1200px"
      />
    </>
  );
};

export default ImageComponent;
