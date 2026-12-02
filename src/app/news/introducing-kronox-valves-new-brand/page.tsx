"use client";

import { ArticleLayout, Lead, H2, P, A, UL, Figure, Cards, CTA } from "../components/Article";

// Kronox brand and website launch (from Kronox_Valves_Blog_with_Images_1.docx, 2 Dec 2026).
// Images live in /public/images/blogs/kronox/.
const KRONOX = "https://www.kronoxvalve.com/";
const IMG = "/images/blogs/kronox";
const BANNER = `${IMG}/kronox-valves-new-brand-banner.jpg`;

const RANGE: { name: string; note: string }[] = [
  { name: "Two-piece ball valves", note: "Versatile solutions for general industrial applications." },
  { name: "Three-piece ball valves", note: "Maintainable designs for process and industrial systems." },
  { name: "Flanged ball valves", note: "Designed for industrial pipeline installations." },
  { name: "Fire-safe ball valves", note: "Selected series tested to API 607." },
  { name: "Sanitary ball valves", note: "Solutions for hygienic process applications." },
  { name: "Multi-port ball valves", note: "Designed for flow diversion and mixing applications." },
  { name: "Metal-seated ball valves", note: "For high-temperature and demanding service conditions." },
];

const MORE_ARTICLES = [
  { category: "Selection Guide", title: "Ball Valve vs Gate Valve: Key Differences", href: "/news/ball-valve-vs-gate-valve" },
  { category: "Technical Guide", title: "L-Port vs T-Port 3-Way Ball Valves", href: "/news/l-port-vs-t-port-3-way-ball-valve" },
  { category: "Buying Guide", title: "Why Buy Valves From a UK Stockist", href: "/news/uk-valve-stockist" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Introducing Kronox Valves: A New Brand, A New Website and a New Standard in Industrial Ball Valves",
  datePublished: "2026-12-02",
  author: { "@type": "Organization", name: "Valvenok Team" },
  publisher: { "@type": "Organization", name: "Valvenok" },
  mainEntityOfPage: "https://www.valvenok.com/news/introducing-kronox-valves-new-brand",
  image: `https://www.valvenok.com${BANNER}`,
  about: { "@type": "Brand", name: "Kronox Valves", url: KRONOX },
};

export default function KronoxLaunchPage() {
  return (
    <ArticleLayout
      schema={schema}
      meta={{
        slug: "/news/introducing-kronox-valves-new-brand",
        category: "Brand News",
        title: "Introducing Kronox Valves: A New Brand, A New Website and a New Standard in Industrial Ball Valves",
        author: "Valvenok Team",
        date: "December 2026",
        cover: BANNER,
        coverAlt: "Introducing Kronox Valves: two-piece, three-piece, flanged and multi-port Kronox ball valves with the Kronox logo and www.kronoxvalve.com",
      }}
    >
      <Lead>
        We are pleased to introduce <A href={KRONOX}>Kronox Valves</A>, a new industrial valve brand with a dedicated
        website designed to make discovering, specifying and sourcing industrial ball valves easier.
      </Lead>
      <P>
        As part of our continued development, we have created a dedicated online platform for Kronox, bringing together
        the brand, its product range and technical information in one place.
      </P>

      <H2>Discover the Kronox Valve Range</H2>
      <P>Kronox specialises in industrial ball valves, offering a range of solutions for demanding industrial applications.</P>
      <Figure
        src={`${IMG}/kronox-industrial-ball-valve-range.jpg`}
        alt="The Kronox ball valve range: two-piece, three-piece, flanged and fire-safe stainless steel ball valves"
        caption="Two-piece, three-piece, flanged and fire-safe Kronox ball valves."
      />
      <UL
        items={RANGE.map((r) => (
          <>
            <strong>{r.name}</strong>: {r.note}
          </>
        ))}
      />
      <P>
        With different materials, pressure ratings, seat configurations and end connections available across the range,
        Kronox provides options to suit a variety of industrial requirements.
      </P>
      <Figure
        src={`${IMG}/kronox-ball-valve-technical-detail.jpg`}
        alt="Cut-away of a Kronox three-piece ball valve showing the ball, seats and stem, next to a close-up of its machined threads"
        caption="Inside a Kronox ball valve: ball, seats and stem, and the machined threads."
      />

      <H2>A Dedicated Website, Built Around Your Requirements</H2>
      <P>The new <A href={KRONOX}>Kronox website</A> provides a central destination to explore the brand and its products.</P>
      <P>Visitors can browse the valve range, access product specifications, review available technical documentation and explore the different series.</P>
      <P>
        The website also makes sourcing easier, with online pricing available for standard catalogue items and the option to
        request quotations for project-specific or non-standard requirements.
      </P>
      <P>
        Whether you are sourcing an individual valve or specifying products for a larger project, the new platform is
        designed to help you find the information you need.
      </P>

      <H2>Explore Kronox Valves Today</H2>
      <P>
        The launch of Kronox represents an exciting step forward for our business, giving the brand its own identity and a
        dedicated platform to showcase its products and capabilities.
      </P>
      <P>
        We invite customers, procurement professionals, engineers and industry partners to visit our new website and
        discover what Kronox has to offer at <A href={KRONOX}><span className="nocap">www.kronoxvalve.com</span></A>.
      </P>
      <Figure
        src={`${IMG}/kronox-valves-new-website.jpg`}
        alt="The new Kronox Valves website, www.kronoxvalve.com, shown on a laptop"
        caption="Explore the new Kronox website at kronoxvalve.com."
      />

      <CTA
        title="Explore the New Kronox Website"
        body={<>Browse the Kronox ball valve range, product specifications and technical documentation. Kronox Valves – Engineered for Industry.</>}
        primary={{ label: "Visit the Kronox website →", href: KRONOX }}
        secondary={{ label: "Request a quote", href: "/contact" }}
      />

      <H2>More to read</H2>
      <Cards
        columns={3}
        items={MORE_ARTICLES.map((article) => ({
          kicker: article.category,
          title: <a href={article.href}>{article.title}</a>,
        }))}
      />
    </ArticleLayout>
  );
}
