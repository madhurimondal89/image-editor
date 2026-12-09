import ImageEditorTool from './image-editor/ImageEditorTool';

const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Image Editor Pro',
  url: 'https://imageeditor.imagecompress.in/',
  image: 'https://imageeditor.imagecompress.in/icon.png',
  description:
    'A fast, free, and 100% client-side online photo editor. Adjust colors, apply filter presets, crop, rotate, draw, add text overlays, and export PNG, JPG, or WebP directly in your browser.',
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'All',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    '100% client-side HTML5 Canvas editing',
    'Brightness, contrast, saturation, hue, blur, sharpness, and vignette adjustments',
    'One-click filter presets',
    'Crop, rotate, and flip tools',
    'Freehand drawing and text overlay',
    'Solid and double photo frames',
    'Export to PNG, JPG, and WebP',
  ],
  author: {
    '@type': 'Organization',
    name: 'ImageCompress.in',
    url: 'https://www.imagecompress.in/',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Image Editor Pro free to use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Image Editor Pro is completely free with no watermarks, no sign-up required, and no limits on the number of images you can edit.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are my photos uploaded to a server?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. All image processing runs 100% locally inside your web browser using HTML5 Canvas. Your photos never leave your device.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which image formats are supported?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can open JPG, PNG, WebP, BMP, and GIF images and export your edited photo as PNG, JPG, or WebP.',
      },
    },
    {
      '@type': 'Question',
      name: 'What editing tools are included?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The editor includes color and tone adjustments, one-click filter presets, rotation and flipping, freehand drawing, custom text overlays, interactive cropping, and customizable frames.',
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ImageEditorTool />
    </>
  );
}
