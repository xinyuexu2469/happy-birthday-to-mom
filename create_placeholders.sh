#!/bin/bash

# Create placeholder images using ImageMagick (if available) or simple files

for i in {1..18}; do
    # Create a simple HTML file that will act as placeholder
    # This creates a colored rectangle with text
    echo '<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="#f5e6d3"/>
  <text x="400" y="300" font-family="Arial" font-size="24" fill="#8b6f47" text-anchor="middle">
    照片 '$i' (请替换为真实照片)
  </text>
  <text x="400" y="340" font-family="Arial" font-size="16" fill="#8b6f47" text-anchor="middle">
    Photo '$i' (Please replace with actual photo)
  </text>
</svg>' > "photo$i.svg"
done

echo "✅ Created 18 placeholder SVG files (photo1.svg - photo18.svg)"
echo "📝 Please replace these with actual JPG photos named photo1.jpg - photo18.jpg"
