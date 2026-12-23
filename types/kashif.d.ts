// Types for the Kashif engine (src/engine.js, or dist/kashif.js as one file).
// The engine runs on the device and never uses the network. See docs/api.md.

export type Level = "danger" | "suspicious" | "unclear";

/** One sign found in the message. `reason` is in Arabic; use `id` and `params` with src/i18n.js for other languages. */
export interface Reason {
  id: string;
  reason: string;
  weight: number;
  params: Record<string, string | number>;
}

/** One thing to do. `text` is in Arabic; use `id` with src/i18n.js for other languages. */
export interface Advice {
  id: string;
  text: string;
}

export interface LinkInfo {
  /** The host as written, e.g. "secure.bankmuscat.com.verify-login.top" */
  host: string;
  /** The real site name, e.g. "verify-login.top" */
  real: string;
  /** The organisation when the link is a known official site, else null */
  official: string | null;
}

export interface PhoneInfo {
  number: string;
  /** ISO 3166 region, e.g. "OM", or null when unknown */
  region: string | null;
  /** True for Arab countries' calling codes */
  arab: boolean;
}

/** What a QR code does, when it is more than a plain link or text */
export interface QrInfo {
  type: string;
  [key: string]: unknown;
}

/** A part of the message that raised a sign, as character positions in the original text */
export interface Span {
  start: number;
  end: number;
  id?: string;
  tag?: string;
}

export interface Result {
  level: Level;
  score: number;
  /** Strongest first */
  reasons: Reason[];
  advice: Advice[];
  links: LinkInfo[];
  phones: PhoneInfo[];
  qr: QrInfo | null;
  spans: Span[];
  /** True when the message was longer than MAX_TOTAL and only its beginning and end were checked */
  truncated: boolean;
  /** Set when the text was a WhatsApp chat (3 or more messages) */
  chat?: { messages: number; senders: number };
}

export interface CheckOptions {
  /** "qr" when the text came from a QR code */
  source?: "text" | "qr";
}

export interface LinkSign {
  id: string;
  weight: number;
  reason: string;
  params?: Record<string, string | number>;
}

export interface LinkAnalysis {
  link: string;
  host: string;
  real: string;
  signs: LinkSign[];
  official: string | null;
}

export interface ChatMessage {
  who: string;
  text: string;
}

export interface Rule {
  id: string;
  weight: number;
  re: RegExp[];
  advice?: string;
  reason: string;
  [key: string]: unknown;
}

export interface FoundPhone {
  raw: string;
  digits: string;
  /** The calling code, e.g. "968" */
  cc: string;
  region: string | null;
  arab: boolean;
  start: number;
  end: number;
}

export interface WarningStrings {
  intro: string;
  dont: string;
  site: string;
  removed: string;
}

/** Checks one message and returns its verdict. Synchronous. */
export function check(message: string, options?: CheckOptions): Result;
/** Folds a text the way the engine compares it: Arabic letter forms, digits, look-alike letters, hidden characters */
export function normalize(text: string): string;
/** The links found in a text, as written */
export function extractLinks(text: string): string[];
/** Analyses one link: its real site name and any signs of a disguise */
export function analyseLink(link: string, opts?: Record<string, unknown>): LinkAnalysis;
/** The registrable site name of a host, e.g. "a.b.example.co.uk" → "example.co.uk" */
export function realDomain(host: string): string;
/** The brand a site name (without its ending) imitates, e.g. "bankmuskat" → "bankmuscat", or null */
export function lookalikeOf(name: string): string | null;
/** A short warning for family and friends, without the message's links or personal details */
export function warningText(message: string, siteUrl?: string, strings?: WarningStrings): string;
/** The text with emails, greeted names and long numbers replaced by "•••" (amounts of money are kept) */
export function maskPersonal(text: string): string;
/** The messages of a WhatsApp chat (copied or exported), or null when the text is not one */
export function parseChat(text: string): { messages: ChatMessage[]; senders: number } | null;
/** Phone numbers found in a text */
export function findPhones(text: string): FoundPhone[];
/** What a QR code's contents do (payment, WhatsApp link, Wi-Fi, …) */
export function qrInfo(data: string): QrInfo;
/** A region's name in a language, e.g. ("en", "OM") → "Oman" */
export function regionName(lang: string, region: string): string;
/** The scam patterns */
export const RULES: Rule[];
export const MAX_INPUT: number;
export const MAX_TAIL: number;
export const MAX_TOTAL: number;
/** The engine's version, the same as the app's */
export const version: string;
