import { TOURS } from "./src/utilities/tours.js";

["heart-of-rwanda", "rwanda-signature-gorilla-big-five-safari", "rwanda-wild-and-wonderful", "kigali-unfiltered"].forEach(slug => {
  const t = TOURS.find(x => x.slug === slug);
  console.log("=== " + slug + " ===");
  t.sections.forEach((s, i) => {
    const t1 = s.list ? "list" : s.text ? "text" : "";
    console.log("  [" + i + "] label=\"" + s.label + "\" type=" + t1);
    if (s.list) console.log("      list:", JSON.stringify(s.list));
    if (s.text) console.log("      text:", s.text);
  });
  console.log("");
});
