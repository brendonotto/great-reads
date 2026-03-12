#!/bin/bash
# Generate PWA icons from SVG sources
# Requires: Inkscape, ImageMagick, or rsvg-convert
#
# Using rsvg-convert (librsvg):
#   brew install librsvg
#   rsvg-convert -w 192 -h 192 static/pwa-192x192.svg -o static/pwa-192x192.png
#   rsvg-convert -w 512 -h 512 static/pwa-512x512.svg -o static/pwa-512x512.png
#
# Using ImageMagick:
#   brew install imagemagick
#   convert -background none -resize 192x192 static/pwa-192x192.svg static/pwa-192x192.png
#   convert -background none -resize 512x512 static/pwa-512x512.svg static/pwa-512x512.png
#
# Using Inkscape:
#   inkscape static/pwa-192x192.svg --export-filename=static/pwa-192x192.png -w 192 -h 192
#   inkscape static/pwa-512x512.svg --export-filename=static/pwa-512x512.png -w 512 -h 512

set -e

if command -v rsvg-convert &> /dev/null; then
    echo "Using rsvg-convert..."
    rsvg-convert -w 192 -h 192 static/pwa-192x192.svg -o static/pwa-192x192.png
    rsvg-convert -w 512 -h 512 static/pwa-512x512.svg -o static/pwa-512x512.png
    echo "✓ Generated PWA icons"
elif command -v convert &> /dev/null; then
    echo "Using ImageMagick..."
    convert -background none -resize 192x192 static/pwa-192x192.svg static/pwa-192x192.png
    convert -background none -resize 512x512 static/pwa-512x512.svg static/pwa-512x512.png
    echo "✓ Generated PWA icons"
elif command -v inkscape &> /dev/null; then
    echo "Using Inkscape..."
    inkscape static/pwa-192x192.svg --export-filename=static/pwa-192x192.png -w 192 -h 192
    inkscape static/pwa-512x512.svg --export-filename=static/pwa-512x512.png -w 512 -h 512
    echo "✓ Generated PWA icons"
else
    echo "Error: No SVG-to-PNG converter found."
    echo "Install one of: librsvg (rsvg-convert), ImageMagick (convert), or Inkscape"
    exit 1
fi
