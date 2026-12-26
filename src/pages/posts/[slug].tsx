import type { ComponentPropsWithoutRef } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Components, ExtraProps } from 'react-markdown';
import rehypePrismPlus from 'rehype-prism-plus';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import type { PageProps } from 'waku/router';
import { requestNotFound } from 'waku/router/server';
import { getPostBySlug, getStaticPostSlugs } from '../../lib/posts';

type NotionSpanProps = ComponentPropsWithoutRef<'span'> &
  ExtraProps & {
    underline?: string | undefined;
    'data-underline'?: string | undefined;
    color?: string | undefined;
  };

const markdownComponents: Components = {
  h1({ children }) {
    return <h1 className="mb-5 mt-8 text-3xl font-bold tracking-tight text-accent">{children}</h1>;
  },
  h2({ children }) {
    return <h2 className="mb-4 mt-7 text-2xl font-bold tracking-tight text-accent">{children}</h2>;
  },
  h3({ children }) {
    return <h3 className="mb-3 mt-6 text-[1.35rem] font-bold tracking-tight text-accent">{children}</h3>;
  },
  p({ children }) {
    return <p className="my-5 text-[1.08rem] leading-8 text-neutral-800">{children}</p>;
  },
  blockquote({ children }) {
    return (
      <blockquote className="my-6 border-l-4 border-accent bg-[#F0EEEB] px-5 py-3 text-[1.06rem] leading-8 text-neutral-600 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 [&>p]:my-2">
        {children}
      </blockquote>
    );
  },
  a({ href, children }) {
    const label = Array.isArray(children) ? children.map(String).join('').trim() : String(children ?? '').trim();

    if (href && !label) {
      return <img src={href} alt="" loading="lazy" decoding="async" className="my-5 max-w-full rounded-sm" />;
    }

    return (
      <a href={href} className="text-accent underline underline-offset-4">
        {children}
      </a>
    );
  },
  img({ src, alt }) {
    return <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" className="my-5 max-w-full rounded-sm" />;
  },
  hr() {
    return <hr className="my-8 border-0 border-t-2 border-neutral-300" />;
  },
  ul({ children }) {
    return <ul className="my-4 ml-6 list-disc space-y-2 text-[1.08rem] leading-8 text-neutral-800">{children}</ul>;
  },
  ol({ children }) {
    return <ol className="my-4 ml-6 list-decimal space-y-2 text-[1.08rem] leading-8 text-neutral-800">{children}</ol>;
  },
  li({ children }) {
    return <li className="pl-1">{children}</li>;
  },
  table({ children }) {
    return (
      <div className="my-6 overflow-x-auto">
        <table className="w-full border-collapse border border-neutral-300 text-left text-sm text-neutral-800">
          {children}
        </table>
      </div>
    );
  },
  thead({ children }) {
    return <thead className="bg-neutral-100 font-semibold text-neutral-900">{children}</thead>;
  },
  tbody({ children }) {
    return <tbody className="divide-y divide-neutral-200">{children}</tbody>;
  },
  tr({ children }) {
    return <tr className="hover:bg-neutral-50/50">{children}</tr>;
  },
  th({ children }) {
    return <th className="border border-neutral-300 px-4 py-2 font-semibold">{children}</th>;
  },
  td({ children }) {
    return <td className="border border-neutral-300 px-4 py-2">{children}</td>;
  },
  strong({ children }) {
    return <strong className="font-bold text-neutral-900">{children}</strong>;
  },
  em({ children }) {
    return <em className="italic">{children}</em>;
  },
  u({ children }) {
    return <u className="underline underline-offset-4">{children}</u>;
  },
  span({
    children,
    node: _node,
    underline,
    'data-underline': dataUnderline,
    color,
    className,
    style,
    ...rest
  }: NotionSpanProps) {
    const isUnderline = underline === 'true' || dataUnderline === 'true';
    const mergedClassName =
      [className, isUnderline ? 'underline underline-offset-4' : ''].filter(Boolean).join(' ') || undefined;
    const mergedStyle = color ? { ...style, color } : style;

    return (
      <span {...rest} className={mergedClassName} style={mergedStyle}>
        {children}
      </span>
    );
  },
  del({ children }) {
    return <del className="line-through text-neutral-500">{children}</del>;
  },
  pre({ children }) {
    return (
      <pre className="my-5 overflow-x-auto rounded-sm border border-neutral-200 bg-[#f9f8f7] p-4 text-sm leading-6 text-neutral-900 font-mono">
        {children}
      </pre>
    );
  },
  code({ className, children, node: _node, ...rest }) {
    const isBlockCode = className?.includes('language-');

    if (isBlockCode) {
      return (
        <code {...rest} className={className}>
          {children}
        </code>
      );
    }

    return (
      <code
        {...rest}
        className="rounded bg-[#efeee9] px-1.5 py-0.5 font-['BlogEnglish'] text-[0.9em] text-[#eb5757] break-words"
      >
        {children}
      </code>
    );
  },
};

export default async function PostDetailPage({ params: { slug } }: PageProps<'/posts/[slug]'>) {
  const post = await getPostBySlug(slug);
  if (!post) {
    requestNotFound();
    return null;
  }

  const { meta, content } = post;

  return (
    <div className="w-full max-w-none">
      <title>{`${meta.title} | Emondora's Blog`}</title>
      <meta name="description" content={meta.summary || 'Documenting the Internet!'} />

      <h1 className="text-4xl font-bold tracking-tight">{meta.title}</h1>
      <p className="my-4 text-neutral-500">{meta.summary}</p>
      <p className="mb-8 text-sm italic text-neutral-500">{meta.date}</p>

      <hr className="my-5 border-0 border-t-2 border-neutral-300" />

      <div className="max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypePrismPlus]}
          components={markdownComponents}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export const getConfig = async () => {
  const staticPaths = await getStaticPostSlugs();

  return {
    render: 'static',
    staticPaths,
  } as const;
};
