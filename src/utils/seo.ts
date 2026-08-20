export const updateMetaTags = (data: {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: string;
}) => {
  // Update document title
  if (data.title) {
    document.title = data.title;
  }

  // Update meta tags
  const updateMetaTag = (name: string, content: string, property?: boolean) => {
    const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    let meta = document.querySelector(selector) as HTMLMetaElement;
    
    if (!meta) {
      meta = document.createElement('meta');
      if (property) {
        meta.setAttribute('property', name);
      } else {
        meta.setAttribute('name', name);
      }
      document.head.appendChild(meta);
    }
    
    meta.setAttribute('content', content);
  };

  if (data.description) {
    updateMetaTag('description', data.description);
  }

  if (data.keywords) {
    updateMetaTag('keywords', data.keywords);
  }

  if (data.ogTitle) {
    updateMetaTag('og:title', data.ogTitle, true);
  }

  if (data.ogDescription) {
    updateMetaTag('og:description', data.ogDescription, true);
  }

  if (data.ogImage) {
    updateMetaTag('og:image', data.ogImage, true);
  }

  if (data.twitterCard) {
    updateMetaTag('twitter:card', data.twitterCard);
  }
};

export const generateStructuredData = (type: 'MusicGroup' | 'Event' | 'MusicRecording', data: any) => {
  const baseStructure = {
    '@context': 'https://schema.org',
    '@type': type
  };

  let structuredData;

  switch (type) {
    case 'MusicGroup':
      structuredData = {
        ...baseStructure,
        name: data.name,
        genre: data.genre,
        description: data.description,
        url: data.url,
        sameAs: data.socialLinks,
        location: {
          '@type': 'Place',
          name: data.location
        }
      };
      break;

    case 'Event':
      structuredData = {
        ...baseStructure,
        name: data.name,
        description: data.description,
        startDate: data.startDate,
        location: {
          '@type': 'Place',
          name: data.venue,
          address: data.address
        },
        performer: {
          '@type': 'MusicGroup',
          name: 'Ritmos de la Calle'
        },
        offers: {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: 'CLP'
        }
      };
      break;

    case 'MusicRecording':
      structuredData = {
        ...baseStructure,
        name: data.title,
        byArtist: {
          '@type': 'MusicGroup',
          name: data.artist
        },
        genre: data.genre,
        datePublished: data.releaseDate,
        duration: data.duration
      };
      break;
  }

  // Add or update structured data script
  let script = document.querySelector('script[type="application/ld+json"]');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  
  script.textContent = JSON.stringify(structuredData);
};