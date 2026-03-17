import assert from "node:assert/strict";
import test from "node:test";
import {
  buildFirstCitationAnchorMap,
  parseArticle,
  parseCitationReferences,
  splitArticleSections,
} from "../lib/article-parser";

const SAMPLE_MARKDOWN = [
  "# Tiêu đề nghiên cứu",
  "",
  "## Nền tảng",
  "",
  "Đoạn văn mở đầu.[^1]",
  "",
  "### Khía cạnh phụ",
  "",
  "Đoạn tiếp theo.2",
  "",
  "## Nguồn trích dẫn",
  "",
  "1. [Tài liệu A](https://example.com/a)",
  "2. [Tài liệu B](https://example.com/b)",
].join("\n");

test("splitArticleSections tách đúng phần nội dung và nguồn", () => {
  const { bodyMarkdown, referencesHeading, referencesMarkdown } = splitArticleSections(SAMPLE_MARKDOWN);

  assert.equal(referencesHeading, "Nguồn trích dẫn");
  assert.match(bodyMarkdown, /## Nền tảng/);
  assert.doesNotMatch(bodyMarkdown, /Tài liệu A/);
  assert.match(referencesMarkdown, /^1\. \[Tài liệu A]/m);
});

test("parseCitationReferences parse danh sách nguồn chuẩn markdown", () => {
  const references = parseCitationReferences(
    "1. [Tài liệu A](https://example.com/a)\n2. [Tài liệu B](https://www.example.com/b)",
  );

  assert.equal(references.length, 2);
  assert.deepEqual(references[0], {
    id: 1,
    title: "Tài liệu A",
    href: "https://example.com/a",
    source: "example.com",
  });
  assert.equal(references[1]?.source, "example.com");
});

test("buildFirstCitationAnchorMap lấy backlink đầu tiên cho từng citation", () => {
  const map = buildFirstCitationAnchorMap("Đoạn một.1 Đoạn hai.1 Đoạn ba[^2] Đoạn bốn[^2]");

  assert.deepEqual(map, {
    1: "cite-1-1",
    2: "cite-2-1",
  });
});

test("parseArticle tạo ToC và context citation đầy đủ", () => {
  const parsed = parseArticle(SAMPLE_MARKDOWN);

  assert.equal(parsed.title, "Tiêu Đề Nghiên Cứu");
  assert.equal(parsed.referencesHeading, "Nguồn Trích Dẫn");
  assert.equal(parsed.references.length, 2);
  assert.ok(parsed.readingMinutes >= 1);
  assert.ok(parsed.tocItems.some((item) => item.text === "Nền Tảng" && item.level === 2));
  assert.ok(parsed.tocItems.some((item) => item.text === "Khía Cạnh Phụ" && item.level === 3));
  assert.ok(parsed.tocItems.some((item) => item.id === "nguon-trich-dan"));
});
