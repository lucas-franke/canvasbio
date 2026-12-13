import { describe, expect, it } from "vitest";

import { imprintOverride, obfuscateEmail } from "./imprint.server";

describe("imprintOverride", () => {
  it("reads name, address lines and e-mail from the environment", () => {
    expect(
      imprintOverride({ IMPRINT_ADDRESS: "Ada | Street 1|12345 Town", IMPRINT_EMAIL: "a@b.de" }),
    ).toEqual({
      name: "Ada",
      address: ["Street 1", "12345 Town"],
      email: "a@b.de",
    });
  });

  it("changes nothing without them", () => {
    expect(imprintOverride({})).toEqual({ name: undefined, address: undefined, email: undefined });
  });
});

describe("obfuscateEmail", () => {
  it("leaves no plain address in the link or its text", () => {
    const html = obfuscateEmail('<a href="mailto:a@b.de">a@b.de</a>', "a@b.de");
    expect(html).not.toContain("a@b.de");
    expect(html).not.toContain("mailto:");
    expect(html.replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))).toBe(
      '<a href="mailto:a@b.de">a@b.de</a>',
    );
  });
});
