// Generates src/app/_data/sample-blogs.ts from the Markdown essays in posts/.
// Run with: npm run content:generate
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const postsDir = 'posts';
const outFile = 'src/app/_data/sample-blogs.ts';

function unquote(value) {
  const trimmed = value.trim();
  const quote = trimmed[0];
  if (quote !== "'" && quote !== '"') return trimmed;
  const inner = trimmed.slice(1, -1);
  return quote === "'" ? inner.replace(/''/g, "'") : inner;
}

function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error('Missing front matter');

  const lines = match[1].split(/\r?\n/);
  const meta = {};
  let listKey = null;
  let foldedKey = null;

  for (const line of lines) {
    const listItem = line.match(/^\s+-\s+(.+)$/);
    if (listItem && listKey) {
      meta[listKey].push(unquote(listItem[1]));
      continue;
    }
    const foldedLine = line.match(/^\s+(.+)$/);
    if (foldedLine && foldedKey) {
      meta[foldedKey].push(foldedLine[1]);
      continue;
    }
    const keyVal = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!keyVal) continue;
    const [, key, value] = keyVal;
    listKey = null;
    foldedKey = null;
    if (value === '' || value === '>-' || value === '>') {
      if (value === '' && /^(tags|references)$/.test(key)) {
        meta[key] = [];
        listKey = key;
      } else if (value === '>-' || value === '>') {
        meta[key] = [];
        foldedKey = key;
      }
    } else {
      meta[key] = unquote(value);
    }
  }
  if (meta.summary) meta.summary = meta.summary.join(' ');
  return { meta, body: match[2] };
}

function stripMarkdown(text) {
  return text
    .replace(/^## .+\r?\n?/m, '')
    .replace(/^\s*[-*] /gm, '• ')
    .replace(/^\s*>\s?/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/_(.+?)_/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\[(.+?)\]\(.+?\)/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function bodyToParts(body) {
  return body
    .split(/\r?\n\r?\n/)
    .map((paragraph) => stripMarkdown(paragraph))
    .filter(Boolean)
    .map((text) => ({ text, blob_url: null, image_caption: null }));
}

function collectMarkdown(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? collectMarkdown(path) : entry.name.endsWith('.md') ? [path] : [];
  });
}

const blogs = collectMarkdown(postsDir)
  .sort()
  .map((file) => {
    const { meta, body } = parseFrontMatter(readFileSync(file, 'utf8'));
    const parts = bodyToParts(body);
    const caption = meta.image_caption || meta.title;
    if (meta.image_url) {
      parts.unshift({ text: '', blob_url: meta.image_url, image_caption: caption });
    }
    return {
      id: meta.id,
      title: meta.title,
      author: meta.author || 'Edmund Bennett',
      theme: meta.theme,
      sub_theme: meta.sub_theme || null,
      blog_parts: parts,
      tags: meta.tags || [],
      references: meta.references || [],
      blob_url: meta.image_url || null,
      image_caption: meta.image_url ? caption : null
    };
  });

const output = `// Auto-generated from posts/*.md by scripts/generate-sample-blogs.mjs. Do not edit manually.
import { Blog } from 'src/app/_models/blog/blog';

export const sampleBlogs: Blog[] = ${JSON.stringify(blogs, null, 2)};
`;

mkdirSync('src/app/_data', { recursive: true });
writeFileSync(outFile, output);
console.log(`Generated ${blogs.length} sample blog posts in ${outFile}`);
