import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  noindex?: boolean;
}

const defaultTitle = "Edike Africa | Pay School Fees Instantly, Repay Comfortably";
const defaultDescription = "Edike helps African parents pay school fees instantly with flexible repayment plans. Keep your child in school while managing finances comfortably. Trusted by 10,000+ families.";
const defaultKeywords = "school fees, education financing, Nigeria, Africa, school fee loan, flexible payment, edtech, fintech";
const defaultOgImage = "https://edike.africa/og-image.png";
const siteUrl = "https://edike.africa";

export const SEO = ({
  title,
  description = defaultDescription,
  keywords = defaultKeywords,
  ogImage = defaultOgImage,
  ogType = "website",
  canonical,
  noindex = false,
}: SEOProps) => {
  const fullTitle = title ? `${title} | Edike Africa` : defaultTitle;
  const canonicalUrl = canonical || siteUrl;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Edike Africa" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@EdikeAfrica" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FinancialService",
          name: "Edike Africa",
          description: description,
          url: siteUrl,
          logo: `${siteUrl}/images/edike-logo.png`,
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+234-801-234-5678",
            contactType: "customer service",
            email: "support@edike.africa",
            areaServed: "NG",
            availableLanguage: ["en"],
          },
          areaServed: {
            "@type": "Country",
            name: "Nigeria",
          },
          serviceType: "Education Financing",
        })}
      </script>
    </Helmet>
  );
};

