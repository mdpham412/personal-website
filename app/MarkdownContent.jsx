import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeHighlight from 'rehype-highlight';
import rehypeKatex from 'rehype-katex';
import Age from './Age';
import PronounceName from './PronounceName';
import rehypeToc from '../lib/toc.mjs';

const TOKEN_RE = /(\{\{age\}\}|\{\{name\}\}|\{\{online_name\}\})/g;
// Markdown images may use the optional title for size metadata: "size=800x600".
const IMAGE_SIZE_RE = /^size=([1-9]\d*)x([1-9]\d*)$/;

function injectTokens(children, { birthdate, name, onlineName }) {
  if (!birthdate && !name && !onlineName) return children;
  return React.Children.map(children, (child) => {
    if (typeof child !== 'string' || !TOKEN_RE.test(child)) return child;
    TOKEN_RE.lastIndex = 0;
    return child.split(TOKEN_RE).map((part, i) => {
      if (part === '{{age}}' && birthdate) return <Age key={i} birthdate={birthdate} />;
      if (part === '{{name}}' && name) {
        return <PronounceName key={i} name={name} src="/audio/name.mp3" />;
      }
      if (part === '{{online_name}}' && onlineName) return onlineName;
      return part;
    });
  });
}

export default function MarkdownContent({
  source,
  birthdate,
  name,
  onlineName,
  className = 'markdown',
  toc = false,
}) {
  if (!source) return null;

  const components = {
    img({ node: _node, title, alt, ...props }) {
      const size = IMAGE_SIZE_RE.exec(title ?? '');
      const width = Number(size?.[1]);
      const height = Number(size?.[2]);
      if (Number.isSafeInteger(width) && Number.isSafeInteger(height)) {
        return <img {...props} alt={alt} width={width} height={height} />;
      }
      return <img {...props} alt={alt} title={title} />;
    },
    a({ node: _node, href, children, ...props }) {
      const isExternal = /^https?:\/\//i.test(href || '');
      return (
        <a
          href={href}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...props}
        >
          {children}
        </a>
      );
    },
    p({ node: _node, children, ...props }) {
      return <p {...props}>{injectTokens(children, { birthdate, name, onlineName })}</p>;
    },
    li({ node: _node, children, ...props }) {
      return <li {...props}>{injectTokens(children, { birthdate, name, onlineName })}</li>;
    },
  };

  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[
          ...(toc ? [rehypeToc] : []),
          rehypeHighlight,
          [rehypeKatex, { output: 'mathml' }],
        ]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
