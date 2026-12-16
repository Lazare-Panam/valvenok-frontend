// Server helpers for the fittings model lists and product pages: load the
// family, build metadata (title ≤ 60, description ≤ 160, product photo as the
// sharing image) and render the client views with only the data they need.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";
import { pageMetadata } from "@/src/app/Common/seo";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import { FAMILIES, loadFamily, type FamilyKey } from "./data";
import type { FamilyConf, FitModel } from "./types";
import ModelsPage from "./ModelsPage";
import ModelDetail from "./ModelDetail";
import { listCopy } from "./lists";
import { bySize } from "./format";
import { KIND_NOTE, SUBTYPES } from "./subtypes";
import TypePage from "@/src/app/_type/TypePage";
import type { TypeItem } from "@/src/app/_type/types";
import RangeCopy from "@/src/app/Common/RangeCopy/RangeCopy";

const cut = (s: string, n: number) => {
  if (s.length <= n) return s;
  const t = s.slice(0, n - 1);
  return `${t.slice(0, t.lastIndexOf(" ")).replace(/[,;:·-]+$/, "")}…`;
};

async function find(key: FamilyKey, id: string): Promise<{ all: FitModel[]; m: FitModel } | null> {
  const all = await loadFamily(key);
  const m = all.find((x) => x.id === id);
  return m ? { all, m } : null;
}

/** Every fitting product page renders on first visit and is then cached (none built ahead), like the actuator
 *  model pages: building them ahead pushed the build over Azure's size limit (15 Dec 2026). */
export async function productParams(key: FamilyKey): Promise<{ id: string }[]> {
  void key;
  return [];
}

function titleFor(key: FamilyKey, m: FitModel) {
  // pageMetadata adds " | Valvenok" (11 characters); keep the whole title ≤ 60
  const size = Object.entries(m.facets).filter(([k, v]) => !["Type", "Units", "Series"].includes(k) && v && v !== "–" && v !== "Same size").map(([, v]) => v).slice(0, 2).join(" × ");
  const tries = [`${m.pn} ${m.kind}, ${size}`, `${m.pn} ${m.kind}`, `${m.pn} ${FAMILIES[key].noun}`, m.pn];
  return tries.find((t) => t.length <= 49 && !t.endsWith(", ")) ?? m.pn;
}

export async function productMetadata(key: FamilyKey, id: string): Promise<Metadata> {
  const hit = await find(key, id);
  if (!hit) return {};
  const { m } = hit;
  const conf = FAMILIES[key];
  const material = conf.common.find(([k]) => k === "Material")?.[1];
  const description = cut(`${conf.brand} ${m.summary}${material ? `, ${material.replace(/ \(SS316\)/, "")}` : ""}. Full specification, quote and WhatsApp support from Valvenok, UK.`, 160);
  const image = m.img || conf.brandLogo;
  const meta = pageMetadata({ title: titleFor(key, m), description, path: `${conf.productBase}/${m.id}`, image });
  // set twitter too, or the list page's twitter card (from a parent layout) leaks in
  return { ...meta, twitter: { card: "summary_large_image", title: `${titleFor(key, m)} | Valvenok`, description, images: [image] } };
}

export async function ProductRoute({ fam, id }: { fam: FamilyKey; id: string }) {
  const hit = await find(fam, id);
  if (!hit) notFound();
  const { all, m } = hit;
  const conf = FAMILIES[fam];
  // the size picker: the same fitting type, up to 40 around this part
  const kind = all.filter((x) => x.kind === m.kind);
  const sizeKey = conf.facets.find((f) => f !== "Type" && f !== "Series") ?? "";
  kind.sort((a, b) => bySize(a.facets[sizeKey] ?? "", b.facets[sizeKey] ?? "") || a.pn.localeCompare(b.pn));
  const at = kind.findIndex((x) => x.id === m.id);
  const sameKind = kind.slice(Math.max(0, at - 20), Math.max(0, at - 20) + 40);
  // related: other fitting types of the same sub-type and size, then neighbours
  const size = Object.values(m.facets)[1];
  const pool = all.filter((x) => x.id !== m.id && x.kind !== m.kind && (m.group ? x.group === m.group : true));
  const related = [...pool.filter((x) => Object.values(x.facets)[1] === size), ...pool].filter((x, i, a) => a.findIndex((y) => y.kind === x.kind) === i).slice(0, 4);
  const filled = related.length < 4 ? [...related, ...kind.filter((x) => x.id !== m.id && !related.includes(x)).slice(0, 4 - related.length)] : related;
  return (
    <>
      <ProductJsonLd
        path={`${conf.productBase}/${m.id}`}
        name={`${m.pn} ${m.kind}`}
        partNumber={m.pn}
        brand={conf.brand}
        image={m.img || conf.brandLogo}
        description={`${conf.brand} ${m.summary}.`}
        category={conf.category}
        specs={[...m.specs, ...conf.common]}
      />
      <ModelDetail conf={conf} m={m} sameKind={sameKind} related={filled} />
    </>
  );
}

export async function ListRoute({ fam, group = "", title, intro, children }: { fam: FamilyKey; group?: string; title?: string; intro?: string; children?: React.ReactNode }) {
  const all = await loadFamily(fam);
  const counts: Record<string, number> = { "": all.length };
  for (const m of all) counts[m.group] = (counts[m.group] ?? 0) + 1;
  // only what the table needs, to keep the page payload small
  const models = (group ? all.filter((m) => m.group === group) : all).map((m) => ({ ...m, specs: m.specs.slice(0, 4) }));
  const copy = listCopy(`${fam}:${group}`, models.length);
  return (
    <ModelsPage conf={FAMILIES[fam]} models={models} group={group} counts={counts} title={title ?? (copy ? (group ? `All ${copy.title}` : copy.title) : FAMILIES[fam].name)} intro={(intro ?? copy?.intro ?? "").replace("{n}", models.length.toLocaleString("en-GB"))}>
      {children}
    </ModelsPage>
  );
}

/** Metadata for /products (the breadcrumb target): canonical on the family's list page */
export function listMetadata(key: FamilyKey): Metadata {
  const conf = FAMILIES[key];
  const meta = pageMetadata({ title: `${conf.name}: all models`, description: cut(`Every ${conf.brand} ${conf.name.toLowerCase()} model in one list. Filter by type and size, open a part for its full specification, or request a quote.`, 160), path: conf.listHref, image: conf.brandLogo });
  return { ...meta, openGraph: { ...meta.openGraph, url: `${conf.productBase}` } };
}

/** Model counts per family and per sub-type, for the type pages */
export async function familyCounts(key: FamilyKey) {
  const models = await loadFamily(key);
  const groups: Record<string, number> = {};
  for (const m of models) groups[m.group] = (groups[m.group] ?? 0) + 1;
  return { total: models.length, groups };
}

/** Size range of a set of models, e.g. 1/8" to 1" · 3 to 38 mm */
function sizeSpan(ms: FitModel[], facets: string[]) {
  const all = ms.flatMap((m) => facets.map((f) => m.facets[f] ?? "")).filter(Boolean);
  const inchS = [...new Set(all.map((v) => v.match(/^[\d][\d\s/.-]*"/)?.[0]).filter((v): v is string => !!v))].sort(bySize);
  const mmS = [...new Set(all.map((v) => v.match(/^([\d.]+) mm/)?.[1]).filter((v): v is string => !!v))].map(Number).sort((a, b) => a - b);
  const span = (a: (string | number)[], u: string) => (a.length > 1 ? `${a[0]} to ${a[a.length - 1]}${u}` : a.length ? `${a[0]}${u}` : "");
  return [span(inchS, ""), span(mmS, " mm")].filter(Boolean).join(" · ");
}

const THREAD_TAGS: [RegExp, string][] = [[/NPT/, "NPT"], [/BSPT/, "BSPT"], [/BSPP|^G\s?\d/, "BSPP"], [/SAE|MS straight/, "SAE/MS"], [/37°/, "37° flare"], [/Metric|^M\d/, "Metric"]];

/** One row per fitting type, opening the models table filtered to it */
function kindItems(ms: FitModel[], conf: FamilyConf, list: string): TypeItem[] {
  const sizeFacets = conf.facets.filter((f) => ["Tube OD", "End 1", "Tube", "Inlet", "OD × ID"].includes(f)).slice(0, 1);
  const kinds = new Map<string, FitModel[]>();
  for (const m of ms) { const k = m.facets.Type || m.kind; kinds.set(k, [...(kinds.get(k) ?? []), m]); }
  return [...kinds.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])).map(([kind, rows]) => {
    const values = [...new Set(rows.flatMap((m) => Object.entries(m.facets).filter(([k]) => !["Type", "Length", "Units", "Tube OD", "Tube", "Colour"].includes(k)).map(([, v]) => v)))];
    const span = sizeSpan(rows, sizeFacets);
    const sizes = [...new Set(rows.map((m) => m.facets[sizeFacets[0] ?? ""]).filter((v) => v && v !== "–"))].sort(bySize);
    return {
      key: kind, name: kind, brand: conf.brand, count: rows.length,
      note: KIND_NOTE[kind.toLowerCase()] ?? (sizes.length ? `${sizeFacets[0]}: ${sizes.slice(0, 5).join(", ")}${sizes.length > 5 ? " and more" : ""}.` : ""),
      img: rows.find((m) => m.img)?.img ?? conf.brandLogo,
      href: `${list}?type=${encodeURIComponent(kind)}`,
      figure: span || undefined,
      tags: THREAD_TAGS.filter(([re]) => values.some((v) => re.test(v))).map(([, t]) => t),
    };
  });
}

/**
 * Level-3 page for one sub-type of a fittings family (tube connectors, pipe elbows, JIC tees...): the shared
 * TypePage design, one row per fitting type, then the range copy. Models table at ./products.
 */
export async function SubTypeRoute({ fam, group }: { fam: FamilyKey; group: string }) {
  const conf: FamilyConf = FAMILIES[fam];
  const c = SUBTYPES[`${fam}:${group}`];
  const g = conf.groups.find((x) => x.slug === group)!;
  const ms = (await loadFamily(fam)).filter((m) => m.group === group);
  const list = `${g.href}/products`;
  const items = kindItems(ms, conf, list);
  const span = sizeSpan(ms, conf.facets.includes("Tube OD") ? ["Tube OD"] : ["End 1", "End 2"]);
  return (
    <TypePage config={{
      kicker: conf.name, h1: c.h1, lead: c.lead,
      specs: [["Models", ms.length ? ms.length.toLocaleString("en-GB") : "See the table"], ["Material", group === "die-electric" ? "316 stainless steel fittings" : "316 stainless steel"], ...(span ? [["Sizes", span] as [string, string]] : []), ...c.facts],
      models: list, total: ms.length, modelsLabel: ms.length ? undefined : "View all models", brands: [conf.brand],
      visual: { img: items[0]?.img ?? conf.brandLogo, alt: `${conf.brand} ${g.label.toLowerCase()}` },
      series: { title: "Pick a fitting type", lead: "Each one opens the product table filtered to it.", items },
      which: { title: "Which one for which job", rows: c.which.map(([job, pick, to]) => ({ job, pick, href: to.startsWith("/") ? to : `${list}?type=${encodeURIComponent(to)}` })) },
      faq: { title: `Questions about ${g.label}`, items: c.faq.map(([icon, q, a]) => ({ icon, q, a })) },
      guides: [{ label: `All ${conf.name.toLowerCase()}`, href: conf.typeHref }, ...conf.groups.filter((x) => x.slug !== group).slice(0, 3).map((x) => ({ label: x.label, href: x.href }))],
      cta: { title: "Know the part number?", text: "Search the table by type, size and thread, or send us a list of what you need and we’ll quote it." },
    }}>
      <RangeCopy path={g.href} />
    </TypePage>
  );
}

/** Metadata for a sub-type's models table (./products) */
export function subTypeListMetadata(fam: FamilyKey, group: string, image?: string): Metadata {
  const conf: FamilyConf = FAMILIES[fam];
  const g = conf.groups.find((x) => x.slug === group)!;
  const t = listCopy(`${fam}:${group}`, 0)?.title ?? g.label;
  const title = [`All ${t} Models`, `All ${t}`, `All ${g.label}`].find((x) => x.length <= 49) ?? `All ${g.label}`;
  return pageMetadata({ title, description: cut(`Every ${conf.brand} part number for ${t.replace(/^[A-Z](?=[a-z])/, (x) => x.toLowerCase())} in one table. Filter by ${conf.facets.slice(0, 3).join(", ").toLowerCase()}, open a part for its full specification or ask for a quote.`, 160), path: `${g.href}/products`, image: image ?? conf.brandLogo });
}

/**
 * Level-3 series page for a family with one series (swivel gauge adaptors, A-/E-series push-in
 * fittings, pneumatic tubing): the same TypePage design, one row per fitting type, then the series
 * sections (about, which, FAQ, guides and quote) as children. Models table at ./products.
 */
export async function SeriesTypeRoute({ fam, kicker, h1, lead, children }: { fam: FamilyKey; kicker: string; h1: [string, string]; lead: string; children?: React.ReactNode }) {
  const conf: FamilyConf = FAMILIES[fam];
  const all = await loadFamily(fam);
  return (
    <TypePage config={{
      kicker, h1, lead,
      specs: [["Models", all.length ? all.length.toLocaleString("en-GB") : "See the table"], ...conf.common.filter(([k]) => k !== "Brand").slice(0, 5)],
      models: conf.listHref, total: all.length, modelsLabel: all.length ? undefined : "View all models", brands: [conf.brand],
      visual: { img: all.find((m) => m.img)?.img ?? conf.brandLogo, alt: `${conf.brand} ${conf.name.toLowerCase()}` },
      series: { title: `Pick ${conf.name.toLowerCase()} by type`, lead: "Each one opens the product table filtered to it.", items: kindItems(all, conf, conf.listHref) },
    }}>
      {children}
    </TypePage>
  );
}
