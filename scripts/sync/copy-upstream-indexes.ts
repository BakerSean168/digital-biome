/**
 * Upstream index copier — replaces locally-generated link-graph.json with the
 * upstream version from <selected-source>/generated/, merging back the local
 * blog edges the upstream graph cannot contain.
 *
 * The upstream knowledge index deliberately excludes blogs/ (blogs travel a
 * separate projection channel), so a wholesale replace erases every
 * blog<->note edge and blog pages render empty upstream/downstream sidebars.
 * Local edges touching obsidian/blogs/ are therefore unioned into the
 * upstream graph, restricted to public notes on both ends so draft or
 * private blogs never leak into backlink lists.
 *
 * Why replace rather than merge?
 *
 *   link-graph: The upstream version (produced by gray-matter + wikilink
 *   resolver) is richer than what build-indexes.ts generates locally.
 *   Specifically it provides:
 *     - `backlinks` pre-computed (avoids runtime graph reversal)
 *     - `display` text on each outgoing link (e.g. alias shown in wikilink)
 *     - `unresolved` list (for future dead-link auditing)
 *   The local version only stores `outgoingIds: string[]` and reverses to
 *   compute backlinks at load time.  We keep the local wrapped format
 *   (`{ version, generatedAt, entries }`) by transforming upstream's bare
 *   array into that shape at copy time, so no consumer code changes.
 *
 *   tag-index: The upstream version counts across the full vault including
 *   the assets/ subtree.  The local version intentionally counts only public
 *   notes, which is more accurate for the site's tag cloud.  We therefore
 *   skip replacing tag-index and let build-indexes.ts own it.
 *
 * Upstream format (bare arrays with camelCase / different structure):
 *   link-graph.json → LinkGraphItem[]
 *     { sourceId, outgoing: [{raw, resolvedId, display}], backlinks, unresolved }
 *
 * Local format expected by knowledge-index-loader.ts:
 *   link-graph.json → { version, generatedAt, entries: LinkGraphEntry[] }
 *     { sourceId, outgoingIds: string[] }
 *
 * This module converts upstream → local format so that no downstream code
 * needs to change.
 */

import fs from 'node:fs';
import path from 'node:path';

// ── Upstream types ──

interface UpstreamLinkTarget {
  raw: string;
  display?: string;
  resolvedId?: string;
  reason?: string;
}

interface UpstreamLinkGraphItem {
  sourceId: string;
  outgoing: UpstreamLinkTarget[];
  backlinks: string[];
  unresolved: UpstreamLinkTarget[];
}

/**
 * Copy and transform the upstream link-graph.json to the local index directory.
 *
 * Transformation: bare UpstreamLinkGraphItem[] → wrapped LinkGraphIndex
 * (`{ version, generatedAt, entries: LinkGraphEntry[] }`).
 *
 * Each upstream entry's `outgoing` array (objects with resolvedId, display, raw)
 * is flattened to `outgoingIds: string[]` (resolved ids only) to match the
 * interface expected by `knowledge-index-loader.ts`.
 *
 * @param knowledgeIndexDir - Absolute path to the upstream knowledge-index directory
 *                            (e.g. `/home/<selected-source>/generated/knowledge-index`)
 * @param indexDir          - Absolute path to the local src/data/indexes directory
 */
export function copyUpstreamLinkGraph(knowledgeIndexDir: string, indexDir: string): void {
  const upstreamPath = path.join(knowledgeIndexDir, 'link-graph.json');
  const localPath = path.join(indexDir, 'link-graph.json');

  if (!fs.existsSync(upstreamPath)) {
    console.log(`  [copy-upstream-indexes] link-graph not found at ${upstreamPath} — skipping`);
    return;
  }

  let upstream: UpstreamLinkGraphItem[];
  try {
    upstream = JSON.parse(fs.readFileSync(upstreamPath, 'utf-8'));
  } catch (e) {
    console.warn(`  [copy-upstream-indexes] Failed to parse upstream link-graph: ${e}`);
    return;
  }

  // Transform to local format
  const merged = new Map<string, Set<string>>();
  for (const item of upstream) {
    const targets = item.outgoing
      .map((o) => o.resolvedId)
      .filter((id): id is string => Boolean(id));
    if (targets.length === 0) continue;
    merged.set(item.sourceId, new Set(targets));
  }

  // Union local blog edges (see module doc). The local graph was just built
  // by buildIndexes from the synced files, blogs included; the reconciled
  // notes-index beside it is the visibility snapshot for both endpoints.
  const localBlogEdges = readLocalBlogEdges(indexDir);
  for (const [sourceId, targetIds] of localBlogEdges) {
    const existing = merged.get(sourceId) ?? new Set<string>();
    for (const targetId of targetIds) existing.add(targetId);
    merged.set(sourceId, existing);
  }

  const entries = [...merged.entries()]
    .map(([sourceId, targetIds]) => ({ sourceId, outgoingIds: [...targetIds] }))
    .filter((entry) => entry.outgoingIds.length > 0);

  const output = {
    version: 1,
    generatedAt: new Date().toISOString(),
    // Also store upstream backlinks as a separate map for potential future use
    entries,
  };

  fs.writeFileSync(localPath, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `  [copy-upstream-indexes] Replaced link-graph.json (${entries.length} entries with outgoing links, ${localBlogEdges.size} local blog sources merged)`,
  );
}

const BLOG_ID_PREFIX = 'obsidian/blogs/';

interface LocalLinkGraph {
  entries?: Array<{ sourceId?: unknown; outgoingIds?: unknown }>;
}

interface LocalNotesIndex {
  entries?: Array<{
    id?: unknown;
    draft?: unknown;
    private?: unknown;
    visibility?: unknown;
  }>;
}

/**
 * Local edges touching a blog, restricted to public notes on both ends.
 * Returns an empty map when the local graph or notes index is absent or
 * malformed; the upstream graph alone is still a valid outcome.
 */
function readLocalBlogEdges(indexDir: string): Map<string, string[]> {
  const result = new Map<string, string[]>();
  const graphPath = path.join(indexDir, 'link-graph.json');
  const notesPath = path.join(indexDir, 'notes-index.json');
  if (!fs.existsSync(graphPath) || !fs.existsSync(notesPath)) return result;

  let graph: LocalLinkGraph;
  let notes: LocalNotesIndex;
  try {
    graph = JSON.parse(fs.readFileSync(graphPath, 'utf-8'));
    notes = JSON.parse(fs.readFileSync(notesPath, 'utf-8'));
  } catch (e) {
    console.warn(`  [copy-upstream-indexes] Failed to parse local indexes for blog merge: ${e}`);
    return result;
  }

  const publicIds = new Set<string>();
  for (const entry of notes.entries ?? []) {
    if (typeof entry.id !== 'string') continue;
    if (entry.draft === true || entry.private === true) continue;
    if (entry.visibility !== undefined && entry.visibility !== 'public') continue;
    publicIds.add(entry.id);
  }

  for (const entry of graph.entries ?? []) {
    if (typeof entry.sourceId !== 'string' || !Array.isArray(entry.outgoingIds)) continue;
    const sourceId = entry.sourceId;
    if (!publicIds.has(sourceId)) continue;
    const targets = entry.outgoingIds.filter(
      (id): id is string =>
        typeof id === 'string' &&
        publicIds.has(id) &&
        (sourceId.startsWith(BLOG_ID_PREFIX) || id.startsWith(BLOG_ID_PREFIX)),
    );
    if (targets.length > 0) result.set(sourceId, targets);
  }
  return result;
}
