import { toString } from "mdast-util-to-string";

// Adds `words` to the YAML frontmatter so reading stats are computed at build time.
export default function remarkWordStats() {
  return (tree: { children: Array<{ type: string; value?: string }> }) => {
    const body = { type: "root", children: tree.children.filter((n) => n.type !== "yaml" && !String(n.type).startsWith("mdxJsx") && n.type !== "mdxjsEsm") };
    const text = toString(body as never).replace(/\s+/g, " ").trim();
    const words = text ? text.split(" ").length : 0;
    const yaml = tree.children.find((n) => n.type === "yaml");
    if (yaml) yaml.value = `${yaml.value ?? ""}\n__words: ${words}`;
    else tree.children.unshift({ type: "yaml", value: `__words: ${words}` });
  };
}
