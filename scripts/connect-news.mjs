// Run once from the root of the real Next.js project: node scripts/connect-news.mjs
// It patches only recognized import/section and dashboard shortcuts; it never overwrites pages.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const home = ["app/(site)/home/page.tsx", "app/home/page.tsx"]
  .map((p) => path.join(root, p))
  .find((p) => fs.existsSync(p));

if (!home) {
  console.error(
    "Не знайдено app/(site)/home/page.tsx або app/home/page.tsx. Додай NewsSection вручну, див. README.",
  );
  process.exitCode = 1;
} else {
  const original = fs.readFileSync(home, "utf8");
  if (/^\s*["']use client["']/.test(original)) {
    console.error(
      "Home є client component. NewsSection потрібно підключити в серверній сторінці або серверному wrapper.",
    );
    process.exitCode = 1;
  } else if (original.includes("<NewsSection")) {
    console.log("Home вже містить NewsSection. Нічого не змінено.");
  } else {
    const match = [...original.matchAll(/^import[\s\S]*?;\s*$/gm)].pop();
    const anchor = original.includes("<BioSection />")
      ? "<BioSection />"
      : original.includes("<ContactSection />")
        ? "<ContactSection />"
        : null;
    if (!match || !anchor) {
      console.error(
        "Структуру Home не розпізнано. Додай імпорт та <NewsSection /> вручну, див. README.",
      );
      process.exitCode = 1;
    } else {
      const tail = match.index + match[0].length;
      let changed =
        original.slice(0, tail) +
        '\nimport { NewsSection } from "@/components/site/NewsSection";' +
        original.slice(tail);
      changed = changed.replace(anchor, `<NewsSection />\n      ${anchor}`);
      fs.writeFileSync(home, changed);
      console.log(`Новини додано до ${path.relative(root, home)} перед ${anchor}`);
    }
  }
}

// Optional shortcut in the admin overview; avoid altering unfamiliar admin layouts.
const dashboard = path.join(root, "app/admin/page.tsx");
if (fs.existsSync(dashboard)) {
  const original = fs.readFileSync(dashboard, "utf8");
  const shortcut = '{ href: "/admin/news", text: "Керувати новинами", icon: Newspaper },';
  if (original.includes('href: "/admin/news"')) {
    console.log("Посилання в адмінці вже існує.");
  } else if (
    original.includes('href: "/admin/status"') &&
    original.includes('from "lucide-react"') &&
    original.includes("const quick = [")
  ) {
    const edited = original
      .replace(
        /import\s*\{([^}]+)\}\s*from\s*["']lucide-react["'];/,
        (full, icons) => `import { ${icons.trim()}, Newspaper } from "lucide-react";`,
      )
      .replace('    { href: "/admin/status"', `    ${shortcut}\n    { href: "/admin/status"`);
    fs.writeFileSync(dashboard, edited);
    console.log("Додано кнопку «Керувати новинами» до швидких дій адмінки.");
  } else {
    console.log("Формат app/admin/page.tsx інший. Додай посилання на /admin/news вручну (README).");
  }
}
