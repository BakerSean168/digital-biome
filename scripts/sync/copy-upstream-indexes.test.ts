import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { copyUpstreamLinkGraph } from './copy-upstream-indexes';

function writeJson(filePath: string, value: unknown): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value), 'utf8');
}

test('merges local blog edges into the upstream link graph', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'db-link-graph-'));
  const upstreamDir = path.join(root, 'upstream');
  const indexDir = path.join(root, 'indexes');

  // Upstream knowledge index excludes blogs/ entirely.
  writeJson(path.join(upstreamDir, 'link-graph.json'), [
    {
      sourceId: 'obsidian/notes/alpha',
      outgoing: [{ raw: 'Beta', resolvedId: 'obsidian/notes/beta' }],
      backlinks: [],
      unresolved: [],
    },
  ]);

  // Local graph built from synced files includes blogs, plus a draft blog
  // and a non-blog edge the upstream resolver already owns.
  writeJson(path.join(indexDir, 'link-graph.json'), {
    version: 1,
    generatedAt: '2026-12-27T00:00:00.000Z',
    entries: [
      {
        sourceId: 'obsidian/blogs/ai-free-quote',
        outgoingIds: ['obsidian/blogs/t3code-lessons', 'obsidian/blogs/draft-post'],
      },
      {
        sourceId: 'obsidian/blogs/t3code-lessons',
        outgoingIds: ['obsidian/blogs/ai-free-quote'],
      },
      { sourceId: 'obsidian/blogs/draft-post', outgoingIds: ['obsidian/blogs/ai-free-quote'] },
      { sourceId: 'obsidian/notes/alpha', outgoingIds: ['obsidian/notes/gamma'] },
      { sourceId: 'obsidian/notes/beta', outgoingIds: ['obsidian/blogs/ai-free-quote'] },
    ],
  });
  writeJson(path.join(indexDir, 'notes-index.json'), {
    version: 1,
    generatedAt: '2026-12-27T00:00:00.000Z',
    entries: [
      { id: 'obsidian/blogs/ai-free-quote', visibility: 'public' },
      { id: 'obsidian/blogs/t3code-lessons', visibility: 'public' },
      { id: 'obsidian/blogs/draft-post', visibility: 'public', draft: true },
      { id: 'obsidian/notes/alpha', visibility: 'public' },
      { id: 'obsidian/notes/beta', visibility: 'public' },
      { id: 'obsidian/notes/gamma', visibility: 'public' },
    ],
  });

  copyUpstreamLinkGraph(upstreamDir, indexDir);

  const merged = JSON.parse(fs.readFileSync(path.join(indexDir, 'link-graph.json'), 'utf8')) as {
    entries: Array<{ sourceId: string; outgoingIds: string[] }>;
  };
  const bySource = new Map(merged.entries.map((e) => [e.sourceId, e.outgoingIds]));

  // Blog<->blog edges survive the upstream replace, in both directions.
  assert.deepEqual(bySource.get('obsidian/blogs/ai-free-quote'), ['obsidian/blogs/t3code-lessons']);
  assert.deepEqual(bySource.get('obsidian/blogs/t3code-lessons'), ['obsidian/blogs/ai-free-quote']);
  // Note -> blog edge merged; upstream-owned note->note edges unchanged and
  // the local alpha->gamma edge is not unioned in.
  assert.deepEqual(bySource.get('obsidian/notes/beta'), ['obsidian/blogs/ai-free-quote']);
  assert.deepEqual(bySource.get('obsidian/notes/alpha'), ['obsidian/notes/beta']);
  // Draft blog never appears as a source.
  assert.equal(bySource.has('obsidian/blogs/draft-post'), false);
});

test('keeps the upstream graph when no local indexes exist', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'db-link-graph-'));
  const upstreamDir = path.join(root, 'upstream');
  const indexDir = path.join(root, 'indexes');
  writeJson(path.join(upstreamDir, 'link-graph.json'), [
    {
      sourceId: 'obsidian/notes/alpha',
      outgoing: [{ raw: 'Beta', resolvedId: 'obsidian/notes/beta' }],
      backlinks: [],
      unresolved: [],
    },
  ]);
  fs.mkdirSync(indexDir, { recursive: true });

  copyUpstreamLinkGraph(upstreamDir, indexDir);

  const merged = JSON.parse(fs.readFileSync(path.join(indexDir, 'link-graph.json'), 'utf8')) as {
    entries: Array<{ sourceId: string; outgoingIds: string[] }>;
  };
  assert.deepEqual(merged.entries, [
    { sourceId: 'obsidian/notes/alpha', outgoingIds: ['obsidian/notes/beta'] },
  ]);
});
