import Image from 'next/image';

const ImageComponent = () => {
  return (
    <div>
      <Image src="/image.jpg" alt="Image" width={500} height={300} srcSet={["/image-small.jpg 300w", "/image-medium.jpg 600w", "/image-large.jpg 1000w"]} sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 300px" lazy={true} />
    </div>
  );
};

export default ImageComponent;