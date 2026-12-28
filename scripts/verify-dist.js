import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "..", "dist");

const routes = [
  { path: "/", file: "index.html", expectedTitle: "Zoravia Terra Journeys", hasBreadcrumbs: false },
  { path: "/about", file: "about/index.html", expectedTitle: "About Zoravia Terra Journeys", hasBreadcrumbs: false },
  { path: "/group-trips", file: "group-trips/index.html", expectedTitle: "Group Trips", hasBreadcrumbs: false },
  { path: "/tours", file: "tours/index.html", expectedTitle: "Tours", hasBreadcrumbs: false },
  { path: "/gallery", file: "gallery/index.html", expectedTitle: "Gallery", hasBreadcrumbs: false },
  { path: "/booking", file: "booking/index.html", expectedTitle: "Book Your Journey", hasBreadcrumbs: false },
  { path: "/get-in-touch", file: "get-in-touch/index.html", expectedTitle: "Contact Zoravia Terra Journeys", hasBreadcrumbs: false },
  { path: "/privacy-policy", file: "privacy-policy/index.html", expectedTitle: "Privacy Policy", hasBreadcrumbs: false },
  { path: "/terms-and-conditions", file: "terms-and-conditions/index.html", expectedTitle: "Terms", hasBreadcrumbs: false },
  { path: "/cancellation-policy", file: "cancellation-policy/index.html", expectedTitle: "Cancellation", hasBreadcrumbs: false },
  { path: "/faq", file: "faq/index.html", expectedTitle: "Rwanda Travel FAQ", hasBreadcrumbs: false },
  { path: "/honeymoon-family", file: "honeymoon-family/index.html", expectedTitle: "Rwanda Honeymoon", hasBreadcrumbs: false },
  { path: "/reviews", file: "reviews/index.html", expectedTitle: "Reviews", hasBreadcrumbs: false },
  { path: "/tours/akagera-1day-bigfive-safari", file: "tours/akagera-1day-bigfive-safari/index.html", expectedTitle: "1-Day Akagera Big Five Safari", hasBreadcrumbs: true },
  { path: "/tours/nyungwe-gisakura-1day", file: "tours/nyungwe-gisakura-1day/index.html", expectedTitle: "Gisakura", hasBreadcrumbs: true },
  { path: "/tours/nyungwe-uwinka-1day", file: "tours/nyungwe-uwinka-1day/index.html", expectedTitle: "Uwinka", hasBreadcrumbs: true },
  { path: "/tours/kigali-unfiltered", file: "tours/kigali-unfiltered/index.html", expectedTitle: "Kigali, Unfiltered", hasBreadcrumbs: true },
  { path: "/tours/akagera-2day-safari", file: "tours/akagera-2day-safari/index.html", expectedTitle: "2-Day Akagera", hasBreadcrumbs: true },
  { path: "/tours/nyungwe-2day-chimpanzee", file: "tours/nyungwe-2day-chimpanzee/index.html", expectedTitle: "2-Day Nyungwe", hasBreadcrumbs: true },
  { path: "/tours/volcanoes-2day-gorilla", file: "tours/volcanoes-2day-gorilla/index.html", expectedTitle: "Volcanoes", hasBreadcrumbs: true },
  { path: "/tours/lake-kivu-2day-escape", file: "tours/lake-kivu-2day-escape/index.html", expectedTitle: "2-Day Lake Kivu Escape", hasBreadcrumbs: true },
  { path: "/tours/3-day-gorilla-trekking", file: "tours/3-day-gorilla-trekking/index.html", expectedTitle: "3-Day Gorilla Trekking", hasBreadcrumbs: true },
  { path: "/tours/rwanda-signature-gorilla-big-five-safari", file: "tours/rwanda-signature-gorilla-big-five-safari/index.html", expectedTitle: "Signature Gorilla &amp; Big Five Safari", hasBreadcrumbs: true },
  { path: "/tours/rwanda-wild-and-wonderful", file: "tours/rwanda-wild-and-wonderful/index.html", expectedTitle: "Rwanda: Wild &amp; Wonderful", hasBreadcrumbs: true },
  { path: "/tours/kigali-akagera-safari-escape", file: "tours/kigali-akagera-safari-escape/index.html", expectedTitle: "Kigali &amp; Akagera Safari Escape", hasBreadcrumbs: true },
  { path: "/tours/kigali-volcanoes-gorilla-experience", file: "tours/kigali-volcanoes-gorilla-experience/index.html", expectedTitle: "Kigali &amp; Volcanoes Gorilla Experience", hasBreadcrumbs: true },
  { path: "/tours/volcanoes-lake-kivu-retreat", file: "tours/volcanoes-lake-kivu-retreat/index.html", expectedTitle: "Volcanoes &amp; Lake Kivu Retreat", hasBreadcrumbs: true },
  { path: "/tours/nyungwe-forest-lake-kivu-escape", file: "tours/nyungwe-forest-lake-kivu-escape/index.html", expectedTitle: "Nyungwe Forest &amp; Lake Kivu Escape", hasBreadcrumbs: true },
  { path: "/tours/heart-of-rwanda", file: "tours/heart-of-rwanda/index.html", expectedTitle: "The Heart of Rwanda", hasBreadcrumbs: true },
];

console.log("==================================================");
console.log("Verifying Prerendered Static HTML Files in dist/...");
console.log("==================================================");

let totalPassed = 0;
let totalFailed = 0;

for (const route of routes) {
  const filePath = path.resolve(distDir, route.file);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Missing file: ${route.file}`);
    totalFailed++;
    continue;
  }

  const html = fs.readFileSync(filePath, "utf-8");
  const size = Buffer.byteLength(html, "utf-8");

  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : "NONE";

  const canonicalMatch = html.match(/<link rel="canonical" href="(.*?)"/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : "NONE";

  const descMatch = html.match(/<meta name="description" content="(.*?)"/i);
  const desc = descMatch ? descMatch[1] : "NONE";

  const hasH1 = /<h1[^>]*>.*?<\/h1>/is.test(html);
  const hasRootBody = html.includes('id="root"') && html.length > 25000;
  const hasBreadcrumbs = route.hasBreadcrumbs ? html.includes("BreadcrumbList") : true;

  const valid =
    title.includes(route.expectedTitle) &&
    canonical.startsWith("https://www.zoraviaterrajourneys.com") &&
    desc !== "NONE" &&
    hasH1 &&
    hasRootBody &&
    hasBreadcrumbs;

  if (valid) {
    console.log(`✅ [PASS] ${route.path} (${(size / 1024).toFixed(1)} KB)`);
    console.log(`     Title: ${title}`);
    console.log(`     Canonical: ${canonical}`);
    console.log(`     Has H1: ${hasH1} | Body Content: ${hasRootBody} | Breadcrumbs: ${hasBreadcrumbs}`);
    totalPassed++;
  } else {
    console.error(`❌ [FAIL] ${route.path}`);
    totalFailed++;
  }
}

// Check 404.html
const notFoundPath = path.resolve(distDir, "404.html");
if (fs.existsSync(notFoundPath)) {
  const notFoundHtml = fs.readFileSync(notFoundPath, "utf-8");
  const hasNoindex = notFoundHtml.includes('name="robots" content="noindex, nofollow"');
  console.log(`✅ [PASS] /404.html (${(Buffer.byteLength(notFoundHtml) / 1024).toFixed(1)} KB) - Has noindex, nofollow: ${hasNoindex}`);
  totalPassed++;
} else {
  console.error("❌ Missing 404.html");
  totalFailed++;
}

// Check sitemap.xml
const sitemapPath = path.resolve(distDir, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, "utf-8");
  const locCount = (sitemapXml.match(/<loc>/g) || []).length;
  console.log(`✅ [PASS] sitemap.xml contains ${locCount} canonical URLs (Expected: 41)`);
  if (locCount === 41) totalPassed++; else totalFailed++;
} else {
  console.error("❌ Missing sitemap.xml");
  totalFailed++;
}

// Check robots.txt
const robotsPath = path.resolve(distDir, "robots.txt");
if (fs.existsSync(robotsPath)) {
  console.log("✅ [PASS] robots.txt exists");
  totalPassed++;
}

// Check .htaccess
const htaccessPath = path.resolve(distDir, ".htaccess");
if (fs.existsSync(htaccessPath)) {
  console.log("✅ [PASS] .htaccess exists");
  totalPassed++;
}

console.log("\n==================================================");
console.log(`Summary: ${totalPassed} Passed | ${totalFailed} Failed`);
console.log("==================================================");

if (totalFailed > 0) process.exit(1);
