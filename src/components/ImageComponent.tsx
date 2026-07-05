import Image from 'next/image';

export function ImageComponent() {
  return (
    <Image src="/image.jpg" alt="Image" lazy={true} />
  );
}