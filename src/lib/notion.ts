/* ====================================================================
   Notion API client + typed helpers for the 3 databases used in the
   portfolio: Projects, Writing, Lab. All reads are wrapped in a small
   normalizer so pages don't have to deal with raw Notion property
   shapes — they get plain objects back.

   Read SETUP_NOTION.md for the database schema each helper expects.
   ==================================================================== */

import { Client, isFullPage } from "@notionhq/client";
import type {
  PageObjectResponse,
  QueryDatabaseParameters,
  RichTextItemResponse,
} from "@notionhq/client/build/src/api-endpoints";

const apiKey = process.env.NOTION_API_KEY;
if (!apiKey) {
  // Don't crash the build if env is missing — just warn. Pages will
  // gracefully render empty states.
  // eslint-disable-next-line no-console
  console.warn("[notion] NOTION_API_KEY is not set — content will be empty");
}

export const notion = new Client({ auth: apiKey ?? "missing" });

/* -------- common types -------- */

export interface NotionFile {
  url: string;
  alt?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  tags: string[];
  brandName: string | null;
  brandColor: string | null;
  year: number | null;
  role: string | null;
  featured: boolean;
  published: boolean;
  date: string | null;
  outcomes: string | null;
  cover: string | null;
  thumbnail: string | null;
  brandLogo: string | null;
}

export interface WritingItem {
  id: string;
  title: string;
  summary: string;
  slug: string;
  tag: string | null;
  readingTime: string | null;
  thumbnail: NotionFile | null;
  published: boolean;
  featured: boolean;
  order: number | null;
  publishedAt: string | null; // ISO date
}

export interface LabItem {
  id: string;
  title: string;
  summary: string;
  slug: string;
  tag: string | null;
  cover: NotionFile | null;
  externalLink: string | null;
  published: boolean;
  order: number | null;
  date: string | null;
}

/* -------- property extraction helpers -------- */

function plain(rt: RichTextItemResponse[] | undefined): string {
  if (!rt) return "";
  return rt.map((r) => r.plain_text).join("");
}

function getProp(page: PageObjectResponse, name: string) {
  return page.properties[name];
}

function getTitle(page: PageObjectResponse, name = "Title"): string {
  const p = getProp(page, name);
  if (p?.type === "title") return plain(p.title);
  return "";
}

function getRichText(page: PageObjectResponse, name: string): string {
  const p = getProp(page, name);
  if (p?.type === "rich_text") return plain(p.rich_text);
  return "";
}

function getNumber(page: PageObjectResponse, name: string): number | null {
  const p = getProp(page, name);
  if (p?.type === "number") return p.number;
  return null;
}

function getCheckbox(page: PageObjectResponse, name: string): boolean {
  const p = getProp(page, name);
  if (p?.type === "checkbox") return p.checkbox;
  return false;
}

function getMultiSelect(page: PageObjectResponse, name: string): string[] {
  const p = getProp(page, name);
  if (p?.type === "multi_select") return p.multi_select.map((x) => x.name);
  return [];
}

function getSelect(page: PageObjectResponse, name: string): string | null {
  const p = getProp(page, name);
  if (p?.type === "select") return p.select?.name ?? null;
  return null;
}

function getUrl(page: PageObjectResponse, name: string): string | null {
  const p = getProp(page, name);
  if (p?.type === "url") return p.url;
  return null;
}

function getDate(page: PageObjectResponse, name: string): string | null {
  const p = getProp(page, name);
  if (p?.type === "date") return p.date?.start ?? null;
  return null;
}

function getFiles(page: PageObjectResponse, name: string): NotionFile | null {
  const p = getProp(page, name);
  if (p?.type !== "files" || p.files.length === 0) return null;
  const first = p.files[0];
  if (first.type === "external") return { url: first.external.url, alt: first.name };
  if (first.type === "file") return { url: first.file.url, alt: first.name };
  return null;
}

function getFileUrl(page: PageObjectResponse, name: string): string | null {
  return getFiles(page, name)?.url ?? null;
}

/* -------- mappers -------- */

function mapProject(page: PageObjectResponse): Project {
  return {
    id: page.id,
    slug: getRichText(page, "Slug"),
    title: getTitle(page, "Title"),
    summary: getRichText(page, "Summary") || null,
    tags: getMultiSelect(page, "Tags"),
    brandName: getRichText(page, "Brand Name") || null,
    brandColor: getRichText(page, "Brand Color") || null,
    year: getNumber(page, "Year"),
    role: getRichText(page, "Role") || null,
    featured: getCheckbox(page, "Featured"),
    published: getCheckbox(page, "Published"),
    date: getDate(page, "Date"),
    outcomes: getRichText(page, "Outcomes") || null,
    cover: getFileUrl(page, "Cover"),
    thumbnail: getFileUrl(page, "Thumbnail"),
    brandLogo: getFileUrl(page, "Brand Logo"),
  };
}

function mapWriting(page: PageObjectResponse): WritingItem {
  return {
    id: page.id,
    title: getTitle(page, "Title"),
    summary: getRichText(page, "Summary"),
    slug: getRichText(page, "Slug"),
    tag: getSelect(page, "Tag"),
    readingTime: getRichText(page, "Reading time") || null,
    thumbnail: getFiles(page, "Thumbnail"),
    published: getCheckbox(page, "Published"),
    featured: getCheckbox(page, "Featured"),
    order: getNumber(page, "Order"),
    publishedAt: getDate(page, "Published at"),
  };
}

function mapLab(page: PageObjectResponse): LabItem {
  return {
    id: page.id,
    title: getTitle(page, "Title"),
    summary: getRichText(page, "Summary"),
    slug: getRichText(page, "Slug"),
    tag: getSelect(page, "Tag"),
    cover: getFiles(page, "Cover"),
    externalLink: getUrl(page, "External link"),
    published: getCheckbox(page, "Published"),
    order: getNumber(page, "Order"),
    date: getDate(page, "Date"),
  };
}

/* -------- queries -------- */

async function queryAll(params: QueryDatabaseParameters): Promise<PageObjectResponse[]> {
  if (!apiKey) return [];
  const out: PageObjectResponse[] = [];
  let cursor: string | undefined = undefined;
  while (true) {
    const res = await notion.databases.query({ ...params, start_cursor: cursor });
    for (const r of res.results) if (isFullPage(r)) out.push(r);
    if (!res.has_more || !res.next_cursor) break;
    cursor = res.next_cursor;
  }
  return out;
}

export async function getProjects(): Promise<Project[]> {
  const dbId = process.env.NOTION_PROJECTS_DB_ID;
  if (!dbId) return [];
  const pages = await queryAll({
    database_id: dbId,
    filter: { property: "Published", checkbox: { equals: true } },
  });
  const items = pages.map(mapProject);
  items.sort((a, b) =>
    new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime()
  );
  return items;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getWriting(): Promise<WritingItem[]> {
  const dbId = process.env.NOTION_WRITING_DB_ID;
  if (!dbId) return [];
  const pages = await queryAll({
    database_id: dbId,
    filter: { property: "Published", checkbox: { equals: true } },
  });
  const items = pages.map(mapWriting);
  items.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if ((a.order ?? Infinity) !== (b.order ?? Infinity)) return (a.order ?? Infinity) - (b.order ?? Infinity);
    return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  });
  return items;
}

export async function getWritingBySlug(slug: string): Promise<WritingItem | null> {
  const all = await getWriting();
  return all.find((w) => w.slug === slug) ?? null;
}

export async function getLab(): Promise<LabItem[]> {
  const dbId = process.env.NOTION_LAB_DB_ID;
  if (!dbId) return [];
  const pages = await queryAll({
    database_id: dbId,
    filter: { property: "Published", checkbox: { equals: true } },
  });
  const items = pages.map(mapLab);
  items.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
  return items;
}

/* -------- page body (for /work/[slug] and /writing/[slug]) -------- */

import { NotionToMarkdown } from "notion-to-md";

export async function getPageMarkdown(pageId: string): Promise<string> {
  if (!apiKey) return "";
  const n2m = new NotionToMarkdown({ notionClient: notion });
  const blocks = await n2m.pageToMarkdown(pageId);
  const md = n2m.toMarkdownString(blocks);
  return md.parent ?? "";
}

/* -------- raw blocks (for richer rendering of /work/[slug]) -------- */

export async function getPageBlocks(pageId: string) {
  if (!apiKey) return [];
  const out: any[] = [];
  let cursor: string | undefined = undefined;
  while (true) {
    const res = await notion.blocks.children.list({ block_id: pageId, start_cursor: cursor });
    out.push(...res.results);
    if (!res.has_more || !res.next_cursor) break;
    cursor = res.next_cursor;
  }
  return out;
}
