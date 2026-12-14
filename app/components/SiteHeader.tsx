'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface SiteHeaderProps {
  activePage: 'editor' | 'guide';
}

const CORE_IMAGE_APPS = [
  {
    name: 'Image Compressor Pro',
    tag: 'JPG • PNG • WEBP',
    href: 'https://image-compressor.imagecompress.in/',
    desc: 'Compress up to 20 images at once with adjustable quality and instant size savings in your browser.',
  },
  {
    name: 'Image Resizer Pro',
    tag: 'PX • % • PRESETS',
    href: 'https://image-resizer.imagecompress.in/',
    desc: 'Resize up to 20 images at once by exact pixels, percentage, or social presets with zero server uploads.',
  },
  {
    name: 'Image to PDF',
    tag: 'IMG → PDF',
    href: 'https://image-to-pdf.imagecompress.in/',
    desc: 'Convert JPG, PNG, WebP, GIF, and BMP images into crisp PDFs or merge multiple images into one file.',
  },
  {
    name: 'Convert to JPG',
    tag: 'PNG / WEBP → JPG',
    href: 'https://convert-to-jpg.imagecompress.in/',
    desc: 'Turn PNG, WebP, and GIF images into universal, lightweight JPG files instantly inside your browser.',
  },
  {
    name: 'Convert from JPG',
    tag: 'JPG → PNG / WEBP',
    href: 'https://convert-from-jpg.imagecompress.in/',
    desc: 'Convert standard JPG photos into transparent-ready PNG, modern WebP, or GIF formats in seconds.',
  },
  {
    name: 'Color Picker Pro',
    tag: 'HEX • OKLCH • PALETTE',
    href: 'https://color-picker.imagecompress.in/',
    desc: 'Pick pixel-accurate colors, extract dominant palettes, and export design tokens 100% inside your browser.',
  },
];

export default function SiteHeader({ activePage }: SiteHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  return (
    <header className="site-header">
      <div className="header-content">
        <Link href="/" className="logo">
          <img src="/icon.png" alt="Image Editor Pro" className="logo-mark" />
          <span className="logo-text">Image Editor Pro</span>
          <span className="logo-badge">100% Local</span>
        </Link>

        <nav className="main-nav" aria-label="Main Navigation">
          <a href="https://www.imagecompress.in/" target="_blank" rel="noopener noreferrer">
            Home
          </a>
          <Link href="/" className={activePage === 'editor' ? 'active' : undefined}>
            Image Editor
          </Link>
          <Link href="/guide" className={activePage === 'guide' ? 'active' : undefined}>
            Editing Guide
          </Link>

          <div ref={dropdownRef} className={`nav-dropdown${dropdownOpen ? ' open' : ''}`}>
            <button
              type="button"
              className="nav-dropdown-btn"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              <span>Core Image Apps</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="nav-dropdown-menu" role="menu" aria-label="Core Image Apps">
              <div className="dropdown-header">
                <span className="dropdown-title">Core Image Apps</span>
                <span className="dropdown-kicker">INSTANT BROWSER PROCESSING</span>
              </div>
              <div className="dropdown-tools-list">
                {CORE_IMAGE_APPS.map((tool) => (
                  <a
                    key={tool.href}
                    href={tool.href}
                    className="dropdown-tool-card"
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <div className="tool-card-top">
                      <span className="tool-card-name">{tool.name}</span>
                      <span className="tool-card-tag">{tool.tag}</span>
                    </div>
                    <span className="tool-card-desc">{tool.desc}</span>
                    <span className="tool-card-cta">Open Tool &rarr;</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
