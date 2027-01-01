import fs from "fs";
import path from "path";

const publicLlmsPath = path.resolve(__dirname, "../../public/llms.txt");
const buildDir = path.resolve(__dirname, "../../build");
const buildLlmsPath = path.join(buildDir, "llms.txt");

describe("/llms.txt static contract", () => {
  let content;

  beforeAll(() => {
    content = fs.readFileSync(publicLlmsPath, "utf8");
  });

  test("exists in site/public and is non-empty plain text without HTML", () => {
    expect(fs.existsSync(publicLlmsPath)).toBe(true);
    expect(content.trim().length).toBeGreaterThan(0);
    expect(content).not.toMatch(/<!DOCTYPE\s+html>/i);
    expect(content).not.toMatch(/<html[\s>]/i);
    expect(content).not.toMatch(/<div\s+id=["']root["']>/i);
  });

  test("follows the llmstxt.org top-down Markdown structure", () => {
    const lines = content.split(/\r?\n/);

    // First non-empty line must be an H1 heading
    const firstNonEmpty = lines.find((line) => line.trim().length > 0);
    expect(firstNonEmpty).toMatch(/^# .+/);

    // Must include a blockquote summary immediately following the H1
    const h1Index = lines.indexOf(firstNonEmpty);
    const nextNonEmpty = lines
      .slice(h1Index + 1)
      .find((line) => line.trim().length > 0);
    expect(nextNonEmpty).toMatch(/^> .+/);

    // Must include H2 resource sections
    const h2Sections = lines.filter((line) => /^## .+/.test(line));
    expect(h2Sections.length).toBeGreaterThanOrEqual(2);
  });

  test("contains valid, unique HTTPS Markdown links with descriptions", () => {
    const linkLines = content
      .split(/\r?\n/)
      .filter((line) => /^- \[/.test(line));

    expect(linkLines.length).toBeGreaterThanOrEqual(5);

    const seenUrls = new Set();
    const markdownLinkRegex = /^- \[([^\]]+)\]\((https:\/\/[^\s)]+)\):\s+.+$/;

    for (const line of linkLines) {
      const match = line.match(markdownLinkRegex);
      expect(match).not.toBeNull();

      const [, title, url] = match;
      expect(title.trim().length).toBeGreaterThan(0);
      expect(() => new URL(url)).not.toThrow();
      expect(seenUrls.has(url)).toBe(false);
      seenUrls.add(url);
    }

    expect(seenUrls.has("https://playground.meshery.io")).toBe(true);
    expect(seenUrls.has("https://play.meshery.io")).toBe(true);
    expect(seenUrls.has("https://docs.meshery.io/")).toBe(true);
    expect(seenUrls.has("https://github.com/meshery/play")).toBe(true);
  });

  test("is copied into site/build/llms.txt when production build exists", () => {
    // Build-parity coverage is conditional on an existing production build
    // (e.g., local runs after `npm run build`); skip when site/build is absent.
    if (!fs.existsSync(buildDir)) {
      return;
    }
    expect(fs.existsSync(buildLlmsPath)).toBe(true);
    const buildContent = fs.readFileSync(buildLlmsPath, "utf8");
    expect(buildContent).toBe(content);
  });
});
