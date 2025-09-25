import express, { Request, Response } from 'express';
import resizeImageWithSharp from '../utilities/sharpToResize';
import { fileExists, getImagePaths } from '../utilities/FileExist';

const router = express.Router();



router.get('/', async (req: Request, res: Response): Promise<Response | void> => {
  console.log('/api/images route called!');

  const filename = req.query.filename as string | undefined;
  const width = req.query.width as string | undefined;
  const height = req.query.height as string | undefined;

  if (!filename) {
    console.log('❌ Missing filename');
    return res.status(400).send('Missing filename, Filename is required');
  }
  
if (!width) {
  console.log('❌ Missing width');
  return res.status(400).send('Missing width');
}

if (!height) {
  console.log('❌ Missing height');
  return res.status(400).send('Missing height');
}

  const widthNum: number = parseInt(width);
  const heightNum: number = parseInt(height);
  if (isNaN(widthNum) || isNaN(heightNum) || widthNum <= 0 || heightNum <= 0) {
    console.log('❌ Invalid width/height:', width, height);
    return res.status(400).send('Width and height must be positive numbers');
  }
 const { inputPath, outputPath } = getImagePaths(filename, widthNum, heightNum);


if (!fileExists(inputPath)) {
    console.log('Original image not found');
    return res.status(404).send('Original image not found');
  }


  const sendFileSafe = (filePath: string): void => {
    res.sendFile(filePath, (err) => {
      if (err) res.status(500).send('Error sending file');
    });
  };


  if (fileExists(outputPath)) {
    console.log('✅ Cached image found, sending:', outputPath);
    return sendFileSafe(outputPath);
    //return res.sendFile(path.resolve(outputPath));
  }


// Resize with sharp and then cache the img
try {
  await resizeImageWithSharp(inputPath, outputPath, widthNum, heightNum);
  console.log('Resized with sharp and then cache the img');
  return sendFileSafe(outputPath);
} catch (err) {
  console.error("❌ Sharp error", err);
  return res.status(500).send("Error processing image");
}

});



export default router;
