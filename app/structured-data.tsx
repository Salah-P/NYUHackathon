export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Wasla",
  "description": "Student carpooling platform connecting National University of Science and Technology students in Oman for safe, affordable, and sustainable travel",
  "url": "https://wasla.om",
  "logo": {
    "@type": "ImageObject",
    "url": "https://wasla.om/logo.png",
    "width": 200,
    "height": 200
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+968-9123-4567",
    "contactType": "customer service",
    "email": "support@wasla.om",
    "availableLanguage": ["English", "Arabic"]
  },
  "sameAs": [
    "https://twitter.com/wasla_om",
    "https://facebook.com/wasla.om",
    "https://instagram.com/wasla.om",
    "https://linkedin.com/company/wasla"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "OM",
    "addressRegion": "Oman"
  },
  "foundingDate": "2024",
  "knowsAbout": [
    "Carpooling",
    "Student Transportation",
    "Ride Sharing",
    "Sustainable Transportation"
  ],
  "serviceArea": {
    "@type": "Country",
    "name": "Oman"
  },
  "applicationCategory": "TravelApplication"
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Wasla",
  "url": "https://wasla.om",
  "description": "Connect with verified National University of Science and Technology students for safe, affordable carpooling in Oman",
  "publisher": {
    "@type": "Organization",
    "name": "Wasla",
    "url": "https://wasla.om",
    "logo": {
      "@type": "ImageObject",
      "url": "https://wasla.om/logo.png"
    }
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://wasla.om/find-ride?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  },
  "inLanguage": "en-US",
  "copyrightYear": "2024",
  "isAccessibleForFree": true
}

export const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Wasla",
  "url": "https://wasla.om",
  "description": "Student carpooling platform for Oman universities",
  "applicationCategory": "TravelApplication",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "OMR"
  },
  "author": {
    "@type": "Organization",
    "name": "Wasla"
  },
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "softwareVersion": "1.0",
  "releaseNotes": "Initial release of Wasla student carpooling platform"
}
