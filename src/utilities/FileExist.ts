import fs from "fs";
import path from "path";


const originalImagesFolder: string = path.join(__dirname, '../../images'); // original images
const resizedCacheFolder: string = path.join(__dirname, '../../images/cache'); // cached resized images



// Ensure resizedCacheFolder exists and if not creat it
if (!fs.existsSync(resizedCacheFolder)) {
  fs.mkdirSync(resizedCacheFolder, { recursive: true });
  console.log('Created resizedCache Folder:', resizedCacheFolder);
}

 
export const getImagePaths = (
  filename: string,
  width: number,
  height: number
): { inputPath: string; outputPath: string } => {
  const inputPath = path.join(originalImagesFolder, `${filename}.jpg`);
  const outputPath = path.join(resizedCacheFolder, `${filename}_${width}x${height}.jpg`);
  return { inputPath, outputPath };
};


  
export const fileExists = (filePath: string): boolean => {
  return fs.existsSync(filePath);
}; 


