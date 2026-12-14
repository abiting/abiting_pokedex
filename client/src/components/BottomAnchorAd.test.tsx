import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import { describe, expect, it } from "vitest";
import pokemonNumbers from "../data/pokemonNumbers.json";
import BottomAnchorAd from "./BottomAnchorAd";

const entries = Object.entries(pokemonNumbers);
const renderBanner = (path: string) => renderToStaticMarkup(
  <Router ssrPath={path}>
    <BottomAnchorAd onClose={() => {}} />
  </Router>,
);

const expectedChineseBanner = (number: number) => {
  if (number <= 200) return ["fonelora_pokemon_go_banner_3024x400_base-scaled.jpeg", "https://app.abiting.cc/archives/4656", "Fonelora Pokémon GO 飛人教學"];
  if (number >= 333 && number <= 555) return ["pikmin_bloom_banner_fullcontent_2560x470.jpg", "https://app.abiting.cc/archives/5672", "Fonelora 2026 皮克敏飛人教學"];
  if (number >= 678 && number <= 778) return ["Bazaart_2026-11-13_120056.jpeg", "https://app.abiting.cc/archives/3932", "Microsoft Office 替代軟體介紹"];
  if (number >= 888 && number <= 999) return ["fonelora_pokemon_go_banner_3024x400_base-scaled.jpeg", "https://coai.abiting.cc/archives/2899", "Fonelora Pokémon GO 飛人教學"];
  return ["Bazaart_F9090110-0349-4151-A75B-BBC9D0F1E137-scaled.jpeg", "https://abiurl.me", "AbiURL 免費短網址服務"];
};

describe("BottomAnchorAd language rules", () => {
  it("removes banners, controls and spacers for all 1,025 English pages", () => {
    expect(entries).toHaveLength(1025);
    for (const [slug] of entries) {
      expect(renderBanner(`/pokemon/${slug}/`), slug).toBe("");
      expect(renderBanner(`/pokemon/${slug}`), slug).toBe("");
    }
  });

  it("preserves image, link, alt, close control and spacer for all 1,025 Chinese pages", () => {
    for (const [slug, number] of entries) {
      const markup = renderBanner(`/pokemon/${slug}/zh/`);
      const [image, link, alt] = expectedChineseBanner(number);
      expect(markup, slug).toContain(image);
      expect(markup, slug).toContain(`href="${link}"`);
      expect(markup, slug).toContain(`alt="${alt}"`);
      expect(markup, slug).toContain('aria-label="關閉廣告"');
      expect(markup, slug).toContain('aria-hidden="true" class="h-20"');
      expect(markup, slug).toContain("fixed inset-x-0 bottom-0");
      expect(renderBanner(`/pokemon/${slug}/zh`), slug).toBe(markup);
    }
  });

  it("does not create banners on unknown pages or unrelated routes", () => {
    for (const path of ["/", "/about/", "/pokemon/not-a-pokemon/", "/pokemon/not-a-pokemon/zh/"]) {
      expect(renderBanner(path), path).toBe("");
    }
  });
});
