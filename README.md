# Catholic Academic Long-Form Site

Website hoc thuat dai trang (single article) xay bang Next.js App Router de trinh bay bao cao nghien cuu Cong giao theo phong cach bien tap hoc thuat:
- de doc tren desktop va mobile
- mau sac liturgical (ivory, violet, gold)
- muc luc dong (ToC), progress doc, trich dan va tai lieu tham khao
- toi uu SEO co ban, test va CI

## 1) Muc tieu du an

Trang web phuc vu 1 bao cao nghien cuu dai, voi cac yeu cau chinh:
- doc muot noi dung dai
- dieu huong nhanh theo muc (ToC + scrollspy)
- hien thi trich dan ro rang theo kieu hoc thuat
- ho tro in/PDF
- giu trai nghiem tot tren mobile

## 2) Tech stack

- Next.js `15` (App Router)
- React `19`
- TypeScript
- Tailwind CSS + `@tailwindcss/typography`
- `react-markdown` + `remark-gfm` + `rehype-slug`
- `github-slugger`
- `lucide-react`
- Unit test bang Node test runner (`tsx --test`)
- E2E test bang Playwright

## 3) Tinh nang chinh

### 3.1 Long-form reading UX

- Hero hoc thuat voi tieu de, badge chu de, thoi gian doc uoc tinh
- Progress bar o dinh viewport
- Typography toi uu cho van ban dai
- Blockquote, bang du lieu, lien ket nguon theo phong cach bien tap
- Nut in/PDF va nut quay lai dau trang

### 3.2 Dieu huong ToC

- Desktop: ToC sticky o cot trai
- Mobile: TOC noi o goc man hinh, mo thanh panel truot
- Scrollspy cap nhat section active theo vi tri cuon
- Ho tro thu gon/mo rong muc con

### 3.3 Trich dan hoc thuat

- Nhan dien citation trong than bai (dang so cuoi cau hoac footnote)
- Sinh anchor trich dan de lien ket 2 chieu
- Danh sach tai lieu tham khao co backlink quay lai vi tri trich dan dau tien

### 3.4 SEO va chia se

- Metadata day du trong `app/layout.tsx`
- JSON-LD `ScholarlyArticle` trong trang chinh
- `robots.txt` va `sitemap.xml` cho App Router
- Anh Open Graph dong tai `/opengraph-image`

### 3.5 Chat luong va do tin cay

- Kiem tra text quality chong mojibake va cam dau `–`/`—`
- Unit test cho parser
- E2E test cho luong ToC/citation/mobile ToC
- CI GitHub Actions: check text -> unit test -> lint -> build

## 4) Cau truc thu muc

```txt
app/
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
  opengraph-image.tsx

components/
  ArticleSearch.tsx
  BackToTopButton.tsx
  MarkdownRenderer.tsx
  MobileTocDock.tsx
  PrintButton.tsx
  ReadingProgress.tsx
  ReferenceList.tsx
  TableOfContents.tsx

content/
  report.txt

lib/
  article-parser.ts
  markdown.ts
  text.ts

scripts/
  check-text-quality.mjs

tests/
  article-parser.test.ts
  e2e/article.spec.ts

.github/workflows/ci.yml
playwright.config.ts
tailwind.config.ts
```

## 5) Khoi dong du an

### 5.1 Yeu cau

- Node.js `>= 20` (khuyen nghi 22)
- npm

### 5.2 Cai dat

```bash
npm install
```

### 5.3 Chay moi truong dev

```bash
npm run dev
```

Mac dinh: [http://localhost:3000](http://localhost:3000)

Neu can ep host/port:

```bash
npm run dev -- --hostname 127.0.0.1 --port 3000
```

### 5.4 Build production

```bash
npm run build
npm run start
```

## 6) Bien moi truong

Tuy chon:

- `NEXT_PUBLIC_SITE_URL`

Vi du:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Bien nay duoc dung cho:
- metadata base URL
- canonical, robots sitemap URL
- JSON-LD `mainEntityOfPage`

## 7) Quy trinh noi dung

### 7.1 Vi tri file noi dung

Dat bai viet tai:

- `content/report.txt`

Trang chu doc file server-side bang `fs/promises` trong `app/page.tsx`.

Neu thieu file, he thong se fallback ve noi dung mac dinh.

### 7.2 Quy tac Markdown bat buoc

- Dung `#` cho tieu de chinh
- Dung `##` va `###` de tao ToC
- Dung bang GFM chuan `| ... |` khi can trinh bay du lieu

Vi du:

```md
## Dao Duc Sinh Hoc
### Nghien Cuu Te Bao Goc
```

### 7.3 Tai lieu tham khao

Phan nguon nen co heading:

```md
## Nguon trich dan
```

Moi dong theo format:

```md
1. [Ten tai lieu](https://example.com)
2. [Nguon khac](https://example.org)
```

Parser se:
- tach than bai va phan nguon
- tao danh sach reference co `id`, `href`, `title`, `source`
- dung lien ket nguoc ve vi tri trich dan dau tien

## 8) Scripts

- `npm run dev`: chay local development
- `npm run build`: build production
- `npm run start`: chay server production
- `npm run lint`: lint Next.js/ESLint
- `npm run check:text`: kiem tra text quality (mojibake + dau cam)
- `npm run test`: chay unit tests
- `npm run test:e2e`: chay Playwright e2e

## 9) Testing

### 9.1 Unit test

`tests/article-parser.test.ts` kiem tra:
- tach phan noi dung va nguon
- parse reference markdown
- map citation anchor dau tien
- parse article va sinh ToC/context

### 9.2 E2E test

`tests/e2e/article.spec.ts` kiem tra:
- Desktop ToC dieu huong dung section
- Citation dan xuong nguon + backlink nguoc
- Mobile TOC noi mo/dong/dieu huong dung

## 10) CI/CD

Workflow: `.github/workflows/ci.yml`

Trinh tu chay:
1. `npm ci`
2. `npm run check:text`
3. `npm run test`
4. `npm run lint`
5. `npm run build`

## 11) Giao dien va design system

- Nen: ivory `#FAFAF9`
- Chu chinh: charcoal `#1F2937`
- Accent chinh: violet
- Accent phu: gold
- Font heading: Playfair Display
- Font body: Lora

Cac token va typography override nam trong:
- `tailwind.config.ts`
- `app/globals.css`

## 12) Ghi chu ky thuat quan trong

- Route `/opengraph-image` dung edge runtime de sinh anh OG.
- ToC slug dua tren `github-slugger`, dong bo voi `rehype-slug`.
- Trang hien la mo hinh single-article (khong CMS, khong multi-route article).

## 13) Troubleshooting

### 13.1 Khong mo duoc localhost

- Dam bao khong co process chiem cong 3000
- Thu:

```bash
npm run dev -- --hostname 127.0.0.1 --port 3000
```

- Neu van loi, doi cong:

```bash
npm run dev -- --hostname 127.0.0.1 --port 3001
```

### 13.2 Loi hien thi tieng Viet

- Dam bao file luu bang UTF-8
- Chay:

```bash
npm run check:text
```

### 13.3 ToC khong hien muc

- Kiem tra bai viet co heading `##` / `###`
- Kiem tra markdown hop le, khong phai text thuan

## 14) Dinh huong mo rong

- Ho tro frontmatter cho metadata bai viet
- Multi-article routing
- Citation engine theo chuan footnote markdown day du
- Visual regression snapshot cho UI hoc thuat

## 15) Deploy GitHub Pages

Du an da duoc cau hinh workflow deploy tai:
- `.github/workflows/deploy-pages.yml`

### 15.1 Cach hoat dong

- Moi lan push len `master` hoac `main`, workflow se:
1. Cai dependency (`npm ci`)
2. Build static export (`npm run build`, tao thu muc `out/`)
3. Push noi dung `out/` len nhanh `gh-pages`

### 15.2 Dieu kien bat buoc tren GitHub

Trong repository settings:
1. Vao `Settings` -> `Pages`
2. Chon `Build and deployment` -> `Source: Deploy from a branch`
3. Chon branch: `gh-pages` va folder: `/ (root)`

### 15.3 URL sau khi deploy

Neu repo la `https://github.com/<user>/<repo>`, site se co dang:
- `https://<user>.github.io/<repo>/`

`next.config.ts` da tu dong set `basePath` theo ten repo khi chay tren GitHub Actions.
