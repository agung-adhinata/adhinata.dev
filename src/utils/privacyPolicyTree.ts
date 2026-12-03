import type { CollectionEntry } from "astro:content";

export interface PrivacyPolicyTreeNode {
  name: string;
  entry?: CollectionEntry<"privacyPolicy">;
  children: PrivacyPolicyTreeNode[];
}

/**
 * Builds a sorted hierarchical tree from flat privacyPolicy collection entries
 * based on "/" segments in each entry's id.
 */
export function buildPrivacyPolicyTree(
  entries: CollectionEntry<"privacyPolicy">[],
): PrivacyPolicyTreeNode[] {
  const root: PrivacyPolicyTreeNode[] = [];

  for (const entry of entries) {
    const parts = entry.id.split("/").filter(Boolean);
    let currentLevel = root;

    parts.forEach((part, index) => {
      let existing = currentLevel.find((node) => node.name === part);
      if (!existing) {
        existing = { name: part, children: [] };
        currentLevel.push(existing);
      }

      if (index === parts.length - 1) {
        existing.entry = entry;
      }

      currentLevel = existing.children;
    });
  }

  sortTreeNodes(root);
  return root;
}

function sortTreeNodes(nodes: PrivacyPolicyTreeNode[]): void {
  nodes.sort((a, b) => {
    const labelA = a.entry?.data.title ?? a.name;
    const labelB = b.entry?.data.title ?? b.name;
    return labelA.localeCompare(labelB);
  });

  for (const node of nodes) {
    if (node.children.length > 0) {
      sortTreeNodes(node.children);
    }
  }
}
