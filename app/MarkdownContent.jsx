import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeHighlight from 'rehype-highlight';
import rehypeKatex from 'rehype-katex';
import Age from './Age';
import PronounceName from './PronounceName';

const TOKEN_RE = /(\{\{age\}\}|\{\{name\}\})/g;

function injectTokens(children, { birthdate, name }) {
  if (!birthdate && !name) return children;
  return React.Children.map(children, (child) => {
    if (typeof child !== 'string' || !TOKEN_RE.test(child)) return child;
    TOKEN_RE.lastIndex = 0;
    return child.split(TOKEN_RE).map((part, i) => {
      if (part === '{{age}}' && birthdate) return <Age key={i} birthdate={birthdate} />;
      if (part === '{{name}}' && name) {
        return <PronounceName key={i} name={name} src="/audio/dung.mp3" />;
      }
      return part;
    });
  });
}

export default function MarkdownContent({ source, birthdate, name, className = 'markdown' }) {
  if (!source) return null;

  const components = {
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
      return <p {...props}>{injectTokens(children, { birthdate, name })}</p>;
    },
    li({ node: _node, children, ...props }) {
      return <li {...props}>{injectTokens(children, { birthdate, name })}</li>;
    },
  };

  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeHighlight, [rehypeKatex, { output: 'mathml' }]]}
        components={components}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
