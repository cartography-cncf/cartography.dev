import type { Element, Root } from "hast";
import { isExternal } from "./site";

/** Makes the links in a post behave like `SiteLink`. */
export function rehypeExternalLinks() {
  return function visit(node: Root | Element) {
    for (const child of node.children) {
      if (child.type !== "element") continue;
      visit(child);
      if (child.tagName !== "a" || !isExternal(String(child.properties.href ?? ""))) continue;
      child.properties.target = "_blank";
      child.properties.rel = "noopener";
      child.children.push({
        type: "element",
        tagName: "span",
        properties: { className: ["sr-only"] },
        children: [{ type: "text", value: " (opens in a new tab)" }],
      });
    }
  };
}
