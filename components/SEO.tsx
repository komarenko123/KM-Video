// src/components/SEO.tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
}

const SEO = ({ 
  title, 
  description, 
  canonicalUrl, 
  ogTitle, 
  ogDescription, 
  ogImage, 
  ogType = 'website' 
}: SEOProps) => {
  const location = useLocation();

  useEffect(() => {
    const baseUrl = 'https://km-video.ru';
    const currentPath = location.pathname;
    const fullUrl = baseUrl + currentPath;

    // Обновляем title
    if (title) {
      document.title = title;
    }

    // Обновляем description
    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }

    // Обновляем canonical URL
    const canonical = canonicalUrl || fullUrl;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    // Обновляем Open Graph теги
    const ogTags = {
      'og:title': ogTitle || title || document.title,
      'og:description': ogDescription || description,
      'og:url': canonical,
      'og:type': ogType,
      'og:image': ogImage || `${baseUrl}/og-image.jpg`,
      'og:site_name': 'KM-Video'
    };

    Object.entries(ogTags).forEach(([property, content]) => {
      if (content) {
        let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('property', property);
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
      }
    });

    // Обновляем Twitter теги
    const twitterTags = {
      'twitter:card': 'summary_large_image',
      'twitter:title': ogTitle || title || document.title,
      'twitter:description': ogDescription || description,
      'twitter:image': ogImage || `${baseUrl}/og-image.jpg`
    };

    Object.entries(twitterTags).forEach(([name, content]) => {
      if (content) {
        let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute('name', name);
          document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
      }
    });

  }, [location.pathname, title, description, canonicalUrl, ogTitle, ogDescription, ogImage, ogType]);

  return null;
};

export default SEO;
