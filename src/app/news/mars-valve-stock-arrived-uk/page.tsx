"use client";

import { ArticleLayout, Lead, H2, P, A, UL, Cards, CTA } from "../components/Article";

// MARS stock arrival (from "MARS Valve Stock Has Arrived at Valvenok.docx", 9 Dec 2026).
// Links stay on valvenok.com, as in the November MARS stock post.
const MARS = "/valves/mars-valves";
const BANNER = "/images/blogs/mars/mars-valve-stock-arrived-uk.jpg";
const TITLE = "MARS Valve Stock Has Arrived at Valvenok – Expanded UK Stock Now Available";

const ENQUIRERS = [
  "Industrial procurement and purchasing teams",
  "Maintenance and engineering departments",
  "OEMs and equipment manufacturers",
  "Industrial contractors and distributors",
];

const MORE_ARTICLES = [
  { category: "Stock Update", title: "Mars Valve Stock Lands in the UK in November", href: "/news/mars-valve-stock-uk-november" },
  { category: "Buying Guide", title: "Why Buy Valves From a UK Stockist", href: "/news/uk-valve-stockist" },
  { category: "Selection Guide", title: "Ball Valve vs Gate Valve: Key Differences", href: "/news/ball-valve-vs-gate-valve" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  datePublished: "2026-12-09",
  author: { "@type": "Organization", name: "Valvenok Team" },
  publisher: { "@type": "Organization", name: "Valvenok" },
  mainEntityOfPage: "https://www.valvenok.com/news/mars-valve-stock-arrived-uk",
  image: `https://www.valvenok.com${BANNER}`,
  about: { "@type": "Brand", name: "MARS Valve" },
};

export default function MarsStockArrivedPage() {
  return (
    <ArticleLayout
      schema={schema}
      meta={{
        slug: "/news/mars-valve-stock-arrived-uk",
        category: "Stock Update",
        title: TITLE,
        author: "Valvenok Team",
        date: "December 2026",
        cover: BANNER,
        coverAlt: "MARS stock has landed: rows of new MARS ball valves, with a three-piece ball valve held up in front, in the Valvenok UK warehouse",
      }}
    >
      <Lead>
        Valvenok has received a substantial new stock order of <A href={MARS}>MARS Valve</A> products, expanding the
        availability of industrial ball valves for customers across the UK.
      </Lead>
      <P>We are pleased to announce that our latest MARS Valve stock delivery has arrived at Valvenok in the UK.</P>
      <P>
        Following a significant stock order, we now have additional MARS Valve products available, strengthening our
        ability to support customers looking for reliable industrial valve solutions with competitive availability and
        UK-based supply.
      </P>

      <H2>Expanded MARS Valve Stock Now Available in the UK</H2>
      <P>Our latest stock arrival represents an important addition to our MARS Valve offering.</P>
      <P>
        With increasing demand for dependable industrial valve solutions, maintaining product availability is essential
        for helping customers keep projects, maintenance schedules and operations moving.
      </P>
      <P>
        By bringing additional MARS Valve stock into the UK, Valvenok aims to provide customers with a more accessible
        supply option, helping reduce reliance on lengthy international lead times.
      </P>
      <P>
        Whether you are sourcing valves for an upcoming project, planned maintenance or ongoing operational requirements,
        our team is available to assist with product enquiries and quotations.
      </P>

      <H2>Looking for MARS Ball Valves in the UK?</H2>
      <P>
        MARS Valve manufactures industrial valve solutions for a range of applications. Through Valvenok, UK customers can
        enquire about <A href={MARS}>MARS Valve products</A> and available stock.
      </P>
      <P>
        If you are looking for MARS ball valves, need to source specific configurations or want to discuss your
        requirements, our sales team can help identify suitable options.
      </P>
      <P>We welcome enquiries from:</P>
      <UL items={ENQUIRERS} />
      <P>Our team can assist with product availability, pricing and technical enquiries.</P>

      <H2>Why Source MARS Valve Products Through Valvenok?</H2>
      <P>
        As a UK supplier of industrial valves and instrumentation products, Valvenok focuses on providing customers with
        accessible stock, responsive support and competitive supply solutions.
      </P>
      <P>Our MARS Valve offering provides customers with another sourcing option when looking for industrial ball valves.</P>
      <P>With this latest stock delivery now received, we are ready to support new enquiries and upcoming requirements.</P>

      <H2>Enquire About Our Newly Arrived MARS Valve Stock</H2>
      <P>
        Our latest MARS Valve stock has arrived, and we are welcoming enquiries from customers looking to purchase or
        source industrial ball valves.
      </P>
      <P>
        If you have a specific model in mind, require a quotation or would like to discuss your requirements, contact our
        team today at <A href="mailto:sales@valvenok.com"><span className="nocap">sales@valvenok.com</span></A>.
      </P>

      <CTA
        title="MARS Valve Stock Is Here"
        body={<>Get in touch with Valvenok today for availability and pricing.</>}
        primary={{ label: "Request a quote →", href: "/contact" }}
        secondary={{ label: "See MARS valves", href: MARS }}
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
