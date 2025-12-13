import { describe, expect, it } from "vitest";

import { MAX_SHARE_URL_LENGTH, createShareLink } from "./shareLink";

describe("createShareLink", () => {
  it("returns the original URL when it is short enough", () => {
    const url = "https://example.com/share";
    const result = createShareLink(url, { now: new Date("2024-01-01T00:00:00Z") });

    expect(result.isShort).toBe(false);
    expect(result.url).toBe(url);
    expect(result.expiresAt).toBeUndefined();
    expect(result.originalLength).toBe(url.length);
  });

  it("creates a short link with 30 day expiry when the URL is long", () => {
    const longUrl = `https://example.com/share?payload=${"x".repeat(MAX_SHARE_URL_LENGTH + 10)}`;
    const now = new Date("2024-05-01T00:00:00Z");

    const result = createShareLink(longUrl, { now });

    expect(result.isShort).toBe(true);
    expect(result.url).toMatch(/^https:\/\/share\.plantrip\/ln\/[a-f0-9]{8}$/);
    expect(result.originalLength).toBe(longUrl.length);
    expect(result.expiresAt?.toISOString()).toBe("2024-05-31T00:00:00.000Z");
  });

  it("can reissue a different short link when a nonce is provided", () => {
    const longUrl = `https://example.com/share?payload=${"y".repeat(MAX_SHARE_URL_LENGTH + 5)}`;
    const now = new Date("2024-05-01T00:00:00Z");

    const first = createShareLink(longUrl, { now, nonce: "a" });
    const second = createShareLink(longUrl, { now, nonce: "b" });

    expect(first.url).not.toBe(second.url);
  });
});
