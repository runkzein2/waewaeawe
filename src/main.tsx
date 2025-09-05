
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { LazyMotion, domAnimation } from 'framer-motion'

// Add SEO meta tags
const updateMetaTags = () => {
  // Primary Meta Tags
  document.title = "LelangMobil.com - Platform Lelang Mobil Terpercaya di Indonesia";
  
  // Add or update meta tags
  const metaTags = [
    { name: "description", content: "LelangMobil.com adalah platform lelang mobil online terpercaya di Indonesia. Temukan mobil berkualitas atau jual mobil Anda dengan harga terbaik melalui proses yang aman dan transparan." },
    { name: "keywords", content: "lelang mobil, jual beli mobil, lelang online, mobil bekas, mobil berkualitas, lelang indonesia" },
    { name: "author", content: "LelangMobil.com" },
    { property: "og:title", content: "LelangMobil.com - Platform Lelang Mobil Terpercaya di Indonesia" },
    { property: "og:description", content: "Temukan mobil impian Anda atau jual mobil dengan harga terbaik di platform lelang mobil online terpercaya di Indonesia." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://lelangmobil.com" },
    { property: "og:image", content: "https://lelangmobil.com/og-image.jpg" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "LelangMobil.com - Platform Lelang Mobil Terpercaya" },
    { name: "twitter:description", content: "Temukan mobil impian Anda atau jual mobil dengan harga terbaik di platform lelang mobil online terpercaya di Indonesia." },
    { name: "twitter:image", content: "https://lelangmobil.com/twitter-image.jpg" },
  ];

  metaTags.forEach(tag => {
    let metaElement = document.querySelector(`meta[${tag.property ? 'property' : 'name'}="${tag.property || tag.name}"]`);
    
    if (!metaElement) {
      metaElement = document.createElement('meta');
      if (tag.property) {
        metaElement.setAttribute('property', tag.property);
      } else {
        metaElement.setAttribute('name', tag.name);
      }
      document.head.appendChild(metaElement);
    }
    
    metaElement.setAttribute('content', tag.content);
  });
};

// Execute the function to set initial meta tags
updateMetaTags();

createRoot(document.getElementById("root")!).render(
  <LazyMotion features={domAnimation}>
    <App />
  </LazyMotion>
);
