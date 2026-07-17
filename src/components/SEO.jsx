import React from 'react';
import { Helmet } from 'react-helmet-async';
import logo from '../assets/logo.jpeg'; 

const SEO = ({ title, description, keywords, url }) => {
  const siteTitle = 'Rakshit Gowda & Associates | Chartered Accountants';
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const siteDesc = description || 'Rakshit Gowda & Associates is a leading firm of Chartered Accountants in Mumbai offering Audit, Taxation, Financial Advisory, and Startup services.';
  const defaultKeywords = 'Rakshit Gowda, Chartered Accountants, Mumbai, CA Firm, Audit, Taxation, GST, Financial Advisory, Startup Incubation, CFO Services';

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={siteDesc} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <meta name="author" content="Rakshit Gowda & Associates" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url || 'https://www.rakshitgowda.com/'} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={siteDesc} />
      <meta property="og:image" content={logo} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url || 'https://www.rakshitgowda.com/'} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={siteDesc} />
      <meta property="twitter:image" content={logo} />

      {/* Favicons */}
      <link rel="icon" type="image/jpeg" href={logo} />
      <link rel="apple-touch-icon" href={logo} />
    </Helmet>
  );
};

export default SEO;
