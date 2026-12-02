import { SITE_URL } from '../../src/utils/structuredData';

const title = 'Work with me: Advisory, Consulting & Mentorship';
const description =
  'Free 30-minute sessions: technology strategy for founders and technical leaders, AI for small businesses, and mentorship for people starting out in tech.';
const url = `${SITE_URL}/work-with-me`;
const image = `${SITE_URL}/images/anuradha-weeraman.jpg`;

export function Head() {
  return (
    <>
      <title>{`${title} | Anuradha Weeraman`}</title>
      <meta name="description" content={description} />
      <meta name="author" content="Anuradha Weeraman" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Anuradha Weeraman" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@anuradha" />

      {/* SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={url} />
    </>
  );
}
