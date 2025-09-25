import sharp from 'sharp';


 const resizeImageWithSharp = async (
  inputPath: string,
  outputPath: string,
  width: number,
  height: number
): Promise<void> => {
  console.log('Resize with sharp and then cache the img');
  await sharp(inputPath).resize(width, height).toFile(outputPath);
  console.log('✅ Image resized and saved:', outputPath);
};

export default resizeImageWithSharp;
