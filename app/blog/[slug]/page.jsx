import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '../../JsonLd';
import MarkdownContent from '../../MarkdownContent';
import { getPost, getPosts } from '../../../lib/content.mjs';
import { creator, homepageUrl, socialImage } from '../../../lib/seo.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  return posts.length > 0 ? posts.map((post) => ({ slug: post.slug })) : [{ slug: '_' }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const pathname = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary || undefined,
    authors: [{ name: creator.name, url: creator.url }],
    alternates: { canonical: pathname },
    openGraph: {
      type: 'article',
      url: pathname,
      siteName: creator.name,
      images: [socialImage],
      authors: [creator.url],
      publishedTime: post.date || undefined,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((entry) => entry.slug === slug);
  const post = posts[index];
  if (!post) notFound();

  const previous = posts[index + 1];
  const next = posts[index - 1];

  return (
    <div className="category-page">
      <JsonLd data={{
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary || undefined,
        url: new URL(`/blog/${post.slug}`, homepageUrl).href,
        datePublished: post.date || undefined,
        author: creator,
      }} />
      <Link href="/blog" className="back-link">
        &larr; back to blog
      </Link>
      <header className="category-header">
        <h1>{post.title}</h1>
        <p className="post-date">
          by <Link href="/">{creator.name}</Link>
          {post.date && <> · <time dateTime={post.date}>{post.date}</time></>}
        </p>
      </header>
      <article>
        <MarkdownContent source={post.body} className="markdown post-body" toc />
      </article>
      {(previous || next) && (
        <nav className="post-navigation" aria-label="Adjacent blog posts">
          {previous && (
            <Link href={`/blog/${previous.slug}`} rel="prev">
              <span>&larr; previous post</span>
              {previous.title}
            </Link>
          )}
          {next && (
            <Link href={`/blog/${next.slug}`} rel="next">
              <span>next post &rarr;</span>
              {next.title}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
