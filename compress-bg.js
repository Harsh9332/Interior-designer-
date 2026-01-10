const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/images/bg';
const outputDir = './public/images/bg/compressed';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Function to compress background images
async function compressBgImages() {
  try {
    const files = fs.readdirSync(inputDir);
    
    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(outputDir, file);
      
      // Skip directories and non-image files
      if (fs.statSync(inputPath).isDirectory() || !file.match(/\.(jpg|jpeg|png|webp)$/i)) {
        continue;
      }
      
      console.log(`Compressing BG: ${file}`);
      
      await sharp(inputPath)
        .jpeg({ 
          quality: 85, 
          progressive: true,
          mozjpeg: true 
        })
        .resize(1920, 1080, { 
          fit: 'cover',
          withoutEnlargement: true 
        })
        .toFile(outputPath);
      
      console.log(`✓ Compressed BG: ${file}`);
    }
    
    console.log('All background images compressed successfully!');
  } catch (error) {
    console.error('Error compressing background images:', error);
  }
}

compressBgImages();