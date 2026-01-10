const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/images';
const outputDir = './public/images/compressed';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Function to compress images
async function compressImages() {
  try {
    const files = fs.readdirSync(inputDir);
    
    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const outputPath = path.join(outputDir, file);
      
      // Skip directories and non-image files
      if (fs.statSync(inputPath).isDirectory() || !file.match(/\.(jpg|jpeg|png|webp)$/i)) {
        continue;
      }
      
      console.log(`Compressing: ${file}`);
      
      await sharp(inputPath)
        .jpeg({ 
          quality: 80, 
          progressive: true,
          mozjpeg: true 
        })
        .resize(1920, 1080, { 
          fit: 'inside',
          withoutEnlargement: true 
        })
        .toFile(outputPath);
      
      console.log(`✓ Compressed: ${file}`);
    }
    
    console.log('All images compressed successfully!');
  } catch (error) {
    console.error('Error compressing images:', error);
  }
}

compressImages();