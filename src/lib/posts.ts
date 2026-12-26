import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export type PostSlug = string & { readonly __brand: 'PostSlug' };

export type PostMeta = {
  readonly title: string;
  readonly summary: string;
  readonly date: string;
};

export type PostSummary = {
  readonly slug: PostSlug;
  readonly title: string;
  readonly date: string;
};

export type PostDetail = {
  readonly slug: PostSlug;
  readonly meta: PostMeta;
  readonly content: string;
};

const POSTS_DIR = path.resolve(process.cwd(), 'private');
const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const CJK_CHAR = /[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/;
const INVALID_SLUG_CHARS = /[%^|?#\\]|\p{Cc}/u;
const TOKEN_PATTERN =
  /(^[ \t]*(`{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?(?:\r?\n[ \t]*\2[ \t]*(?=\r?\n|$)|$))|((`+)(?:(?!\4)[^\r\n])+\4)|(([ \t]*)(\*\*(?:`+[^`\r\n]+`+|(?!\*\*)[^\r\n])+?\*\*)([ \t]*))/gm;

const postFilePath = (slug: string): string => path.resolve(POSTS_DIR, `${slug}.md`);

const isErrnoException = (err: unknown): err is NodeJS.ErrnoException =>
  typeof err === 'object' &&
  err !== null &&
  'code' in err &&
  (typeof err.code === 'string' || err.code === undefined);

export const isPostSlug = (input: string): input is PostSlug => {
  if (
    input.length === 0 ||
    input === '.' ||
    input === '..' ||
    input.includes('/') ||
    INVALID_SLUG_CHARS.test(input)
  ) {
    return false;
  }

  const resolved = postFilePath(input);
  const rel = path.relative(POSTS_DIR, resolved);
  return rel === `${input}.md` && !rel.startsWith('..') && !path.isAbsolute(rel);
};

export const normalizeCjkEmphasis = (markdown: string): string =>
  markdown.replace(
    TOKEN_PATTERN,
    (
      match: string,
      fencedBlock: string | undefined,
      _fence: string | undefined,
      inlineCode: string | undefined,
      _ticks: string | undefined,
      _boldMatch: string | undefined,
      sBefore: string | undefined,
      boldBlock: string | undefined,
      sAfter: string | undefined,
      offset: number,
      fullStr: string,
    ): string => {
      if (fencedBlock !== undefined || inlineCode !== undefined || boldBlock === undefined) {
        return match;
      }

      const before = sBefore ?? '';
      const after = sAfter ?? '';
      const prevChar = offset > 0 ? (fullStr[offset - 1] ?? '') : '';
      const nextChar =
        offset + match.length < fullStr.length ? (fullStr[offset + match.length] ?? '') : '';

      const prefix = !before && CJK_CHAR.test(prevChar) ? ' ' : '';
      const suffix = !after && CJK_CHAR.test(nextChar) ? ' ' : '';

      return `${before}${prefix}${boldBlock}${suffix}${after}`;
    },
  );

export const parseFrontmatter = (raw: string): { meta: PostMeta; body: string } => {
  const match = FRONTMATTER_PATTERN.exec(raw);
  const frontmatterBlock = match?.[1];
  const body = match?.[2] ?? raw;

  if (frontmatterBlock === undefined) {
    return {
      meta: { title: 'Untitled', summary: '', date: '1970-01-01' },
      body,
    };
  }

  const fields = new Map<string, string>();
  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    if (!key) continue;
    const value = line
      .slice(colonIndex + 1)
      .trim()
      .replace(/^(['"])(.*)\1$/, '$2');
    fields.set(key, value);
  }

  return {
    meta: {
      title: fields.get('title') || 'Untitled',
      summary: fields.get('summary') || '',
      date: fields.get('date') || '1970-01-01',
    },
    body,
  };
};

export const parsePost = (raw: string): { meta: PostMeta; content: string } => {
  const { meta, body } = parseFrontmatter(raw);
  return {
    meta,
    content: normalizeCjkEmphasis(body),
  };
};

export const getStaticPostSlugs = async (): Promise<PostSlug[]> => {
  const entries = await readdir(POSTS_DIR);
  return entries
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -3))
    .filter(isPostSlug)
    .sort((a, b) => a.localeCompare(b));
};

export const listPosts = async (): Promise<PostSummary[]> => {
  const slugs = await getStaticPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug): Promise<PostSummary> => {
      const raw = await readFile(postFilePath(slug), 'utf8');
      const { meta } = parseFrontmatter(raw);
      return {
        slug,
        title: meta.title,
        date: meta.date,
      };
    }),
  );

  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
};

export const getPostBySlug = async (slug: string): Promise<PostDetail | null> => {
  if (!isPostSlug(slug)) {
    return null;
  }

  let raw: string;
  try {
    raw = await readFile(postFilePath(slug), 'utf8');
  } catch (err: unknown) {
    if (isErrnoException(err) && err.code === 'ENOENT') {
      return null;
    }
    throw err;
  }

  return {
    slug,
    ...parsePost(raw),
  };
};
