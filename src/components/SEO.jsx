import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "My Store",
  description = "Best products online",
  keywords = "ecommerce, shopping",
  image = "https://via.placeholder.com/1200x630",
  url = window.location.href,
}) => {
  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph (WhatsApp, Facebook) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />

      {/* Twitter SEO */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <meta name="robots" content="index, follow" />
      <meta name="author" content="Niraj Kumar" />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEO;
