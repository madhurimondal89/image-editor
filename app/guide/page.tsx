import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Complete Guide to Online Image Editing | Image Editor Pro',
  description:
    'Learn how to adjust colors, apply filter presets, crop, rotate, draw, add text overlays, and frame photos 100% in your browser with Image Editor Pro.',
  alternates: {
    canonical: '/guide',
  },
};

export default function GuidePage() {
  return (
    <div className="dose-page">
      <header className="site-header">
        <div className="header-content">
          <Link href="/" className="logo">
            <img src="/logo.png" alt="ImageCompress Logo" />
          </Link>
          <nav className="main-nav" aria-label="Main Navigation">
            <Link href="/">Image Editor</Link>
            <Link href="/guide">Guide</Link>
            <a href="https://www.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Home
            </a>
            <a href="https://image-compressor.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Image Compressor
            </a>
            <a href="https://image-to-pdf.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Image to PDF
            </a>
            <a href="https://convert-to-jpg.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Convert to JPG
            </a>
            <a href="https://convert-from-jpg.imagecompress.in/" target="_blank" rel="noopener noreferrer">
              Convert from JPG
            </a>
          </nav>
        </div>
      </header>

      <main className="dose-main">
        <div className="max-w-[800px] mx-auto">
          <article className="dose-card guide-article">
            <div className="intro-text">
              <h1 className="text-[clamp(1.75rem,3.2vw,2.35rem)] font-bold text-[var(--color-ink)] mb-2">
                Complete Guide to Image Editing
              </h1>
              <p className="text-[var(--color-muted)] text-base">
                How to enhance, crop, annotate, and export JPG, PNG, and WebP photos directly in your browser without
                uploading a single file.
              </p>
            </div>

            <section className="guide-section">
              <h2>7 Built-In Studio Tools</h2>
              <ul>
                <li>
                  <strong>Adjust:</strong> Fine-tune brightness, contrast, saturation, hue, blur, sharpness, color
                  temperature, vignette, grayscale, sepia, invert, and opacity in real time.
                </li>
                <li>
                  <strong>Presets:</strong> Apply one-click photo looks such as Vivid, Warm, Cool, Vintage, Dramatic, or
                  B&amp;W.
                </li>
                <li>
                  <strong>Transform:</strong> Rotate by 90° increments or custom angles, and flip horizontally or
                  vertically.
                </li>
                <li>
                  <strong>Draw:</strong> Sketch freehand annotations, arrows, or highlights with adjustable brush size
                  and color, plus undo and clear controls.
                </li>
                <li>
                  <strong>Text:</strong> Add custom text overlays with selectable font family, size, color, and canvas
                  positioning.
                </li>
                <li>
                  <strong>Crop:</strong> Drag a selection on the canvas to trim unwanted edges or frame your subject
                  precisely.
                </li>
                <li>
                  <strong>Frame:</strong> Wrap your edited image in solid or double borders with customizable color,
                  thickness, and corner radius.
                </li>
              </ul>
            </section>

            <section className="guide-section">
              <h2>Supported Input &amp; Export Formats</h2>
              <p>
                Image Editor Pro opens all standard browser-supported image formats and lets you export your finished
                work in PNG, JPG, or WebP:
              </p>
              <div className="table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Format</th>
                      <th>Best Used For</th>
                      <th>Transparency</th>
                      <th>Export Option</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>PNG</strong>
                      </td>
                      <td>Logos, UI screenshots, sharp text, graphics</td>
                      <td>Yes (Alpha preserved)</td>
                      <td>Lossless PNG</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>JPG</strong>
                      </td>
                      <td>Photographs, social media posts, blog banners</td>
                      <td>Flattened</td>
                      <td>High-quality JPEG (92%)</td>
                    </tr>
                    <tr>
                      <td>
                        <strong>WebP</strong>
                      </td>
                      <td>Modern web pages, hero images, fast loading</td>
                      <td>Yes (Alpha preserved)</td>
                      <td>Optimized WebP (92%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="guide-section">
              <h2>100% Client-Side Browser Privacy</h2>
              <p>
                Unlike cloud editors that upload your personal photos or documents to remote servers, Image Editor Pro
                processes every filter, crop, drawing stroke, and export locally inside your browser using HTML5 Canvas.
                Your images never leave your device, ensuring instant previews and complete privacy.
              </p>
            </section>

            <div className="guide-cta">
              <Link href="/" className="guide-cta-btn">
                Open Image Editor Pro
              </Link>
            </div>
          </article>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <p className="copyright">&copy; 2025 imagecompress.in All Rights Reserved.</p>
          <nav className="footer-nav">
            <a href="https://www.imagecompress.in/about-us/" target="_blank" rel="noopener noreferrer">
              About Us
            </a>
            <a href="https://www.imagecompress.in/contact-us/" target="_blank" rel="noopener noreferrer">
              Contact Us
            </a>
            <a href="https://www.imagecompress.in/disclaimer/" target="_blank" rel="noopener noreferrer">
              Disclaimer
            </a>
            <a href="https://www.imagecompress.in/dmca-policy/" target="_blank" rel="noopener noreferrer">
              DMCA Policy
            </a>
            <a href="https://www.imagecompress.in/privacy-policy/" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
            <a href="https://www.imagecompress.in/terms-and-conditions/" target="_blank" rel="noopener noreferrer">
              Terms and Conditions
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
