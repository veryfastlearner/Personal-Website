interface AstNode {
  type: string;
  depth?: number;
  value?: string;
  children?: AstNode[];
}

interface AstroFile {
  data: {
    astro?: {
      frontmatter?: { title?: unknown };
    };
  };
}

function textContent(node: AstNode): string {
  if (node.type === "text" || node.type === "inlineCode") return node.value ?? "";
  return (node.children ?? []).map(textContent).join("");
}

export function stripDuplicateTitle() {
  return (tree: { children: AstNode[] }, file: AstroFile) => {
    const title = file.data.astro?.frontmatter?.title;
    if (typeof title !== "string") return;

    const index = tree.children.findIndex(
      (node) => node.type !== "yaml" && node.type !== "frontmatter",
    );
    const first = tree.children[index];
    if (!first || first.type !== "heading" || first.depth !== 1) return;
    if (textContent(first).trim() !== title.trim()) return;

    tree.children.splice(index, 1);
  };
}
