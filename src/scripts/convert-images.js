import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, "../assets");
const outputDir = path.join(__dirname, "../assets/optimized");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir);

async function convertImages() {
  for (const file of files) {
    if (!/\.(png|jpg|jpeg)$/i.test(file)) {
      continue;
    }

    const inputPath = path.join(inputDir, file);

    const outputName = file.replace(
      /\.(png|jpg|jpeg)$/i,
      ".webp"
    );

    const outputPath = path.join(outputDir, outputName);

    try {
      await sharp(inputPath)
        .resize({
          width: 1200,
          withoutEnlargement: true,
        })
        .webp({
          quality: 80,
        })
        .toFile(outputPath);

      console.log(`✓ ${file} → ${outputName}`);
    } catch (error) {
      console.error(`✗ Failed: ${file}`, error);
    }
  }
}

convertImages();