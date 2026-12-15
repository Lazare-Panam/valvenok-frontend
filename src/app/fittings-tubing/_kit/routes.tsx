// Server helpers for the fittings model lists and product pages: load the
// family, build metadata (title ≤ 60, description ≤ 160, product photo as the
// sharing image) and render the client views with only the data they need.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as React from "react";
import { pageMetadata } from "@/src/app/Common/seo";
import ProductJsonLd from "@/src/app/Common/ProductJsonLd";
import { FAMILIES, loadFamily, type FamilyKey } from "./data";
import type { FitModel } from "./types";
import ModelsPage from "./ModelsPage";
import ModelDetail from "./ModelDetail";
import { listCopy } from "./lists";
import { bySize } from "./format";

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
    <ModelsPage conf={FAMILIES[fam]} models={models} group={group} counts={counts} title={title ?? copy?.title ?? FAMILIES[fam].name} intro={(intro ?? copy?.intro ?? "").replace("{n}", models.length.toLocaleString("en-GB"))}>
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
