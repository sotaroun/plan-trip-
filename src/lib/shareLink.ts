export const MAX_SHARE_URL_LENGTH = 140;
const SHORT_LINK_BASE = "https://share.plantrip/ln/";

export interface ShareLinkResult {
  url: string;
  isShort: boolean;
  expiresAt?: Date;
  originalLength: number;
}

export interface ShareLinkOptions {
  now?: Date;
  nonce?: string;
}

const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * 24 * 60 * 60 * 1000);

const makeHash = (value: string) => {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash.toString(16).padStart(8, "0").slice(0, 8);
};

export function createShareLink(
  originalUrl: string,
  options: ShareLinkOptions = {},
): ShareLinkResult {
  const { now = new Date(), nonce = "" } = options;
  const trimmed = originalUrl.trim();
  const baseResult = { originalLength: trimmed.length || 0 };

  if (!trimmed) {
    return { url: "", isShort: false, ...baseResult };
  }

  if (trimmed.length <= MAX_SHARE_URL_LENGTH) {
    return { url: trimmed, isShort: false, ...baseResult };
  }

  const expiresAt = addDays(now, 30);
  const shortId = makeHash(`${trimmed}|${nonce}`);

  return {
    url: `${SHORT_LINK_BASE}${shortId}`,
    isShort: true,
    expiresAt,
    ...baseResult,
  };
}
