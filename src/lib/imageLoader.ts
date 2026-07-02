import { NextApiRequest, NextApiResponse } from 'next';
import sharp from 'sharp';

const imageLoader = async (req: NextApiRequest, res: NextApiResponse) => {
  const { src, width, quality } = req.query;

  if (!src || !width) {
    return res.status(400).json({ message: 'Missing required parameters' });
  }

  try {
    const image = await sharp(src as string);
    const metadata = await image.metadata();
    const resizedImage = await image.resize(parseInt(width as string));
    const optimizedImage = await resizedImage.toFormat('webp', { quality: parseInt(quality as string) || 80 });

    res.setHeader('Content-Type', 'image/webp');
    res.setHeader('Cache-Control', 'public, max-age=31536000');
    return res.send(optimizedImage);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to load image' });
  }
};

export default imageLoader;
