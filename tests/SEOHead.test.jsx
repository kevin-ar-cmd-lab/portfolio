import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import SEOHead from '../components/SEOHead';

describe('SEOHead', () => {
  it('renders with default props', () => {
    render(<SEOHead />);
    // The Head mock just renders children inline
    const title = document.querySelector('title');
    expect(title).toHaveTextContent("Kevin's Digital Space");
  });

  it('renders custom title and description', () => {
    render(
      <SEOHead seo={{ title: 'About Me', description: 'Learn about Kevin' }} />
    );
    const title = document.querySelector('title');
    expect(title).toHaveTextContent('About Me');
  });

  it('renders structured data as JSON-LD script', () => {
    render(<SEOHead seo={{ title: 'Test Page' }} />);
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).toBeTruthy();
    const data = JSON.parse(script.innerHTML);
    expect(data['@type']).toBe('WebPage');
    expect(data.name).toBe('Test Page');
  });

  it('renders blog schema when schemaType is blog', () => {
    render(<SEOHead seo={{ title: 'Blog Post' }} schemaType="blog" />);
    const script = document.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script.innerHTML);
    expect(data['@type']).toBe('BlogPosting');
    expect(data.headline).toBe('Blog Post');
    expect(data.author.name).toBe('Kevin Juma');
  });

  it('renders org schema when schemaType is org', () => {
    render(<SEOHead seo={{}} schemaType="org" />);
    const script = document.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script.innerHTML);
    expect(data['@type']).toBe('Organization');
    expect(data.name).toBe('Kevin Digital Space');
  });

  it('renders absolute og:image and twitter card tags', () => {
    render(<SEOHead seo={{ title: 'Projects', image: '/og/projects.png' }} />);
    const og = document.querySelector('meta[property="og:image"]');
    expect(og.getAttribute('content')).toMatch(/^https:\/\/.+\/og\/projects\.png$/);
    const card = document.querySelector('meta[name="twitter:card"]');
    expect(card.getAttribute('content')).toBe('summary_large_image');
  });

  it('renders a canonical link', () => {
    render(<SEOHead seo={{ url: 'https://example.com/about' }} />);
    const link = document.querySelector('link[rel="canonical"]');
    expect(link.getAttribute('href')).toBe('https://example.com/about');
  });
});
