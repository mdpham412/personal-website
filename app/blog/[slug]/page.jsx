import Link from 'next/link';
import { notFound } from 'next/navigation';
import MarkdownContent from '../../MarkdownContent';
import { getPost, getPosts } from '../../../lib/content.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  return posts.length > 0 ? posts.map((post) => ({ slug: post.slug })) : [{ slug: '_' }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary || undefined,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="category-page">
      <Link href="/blog" className="back-link">
        &larr; back to blog
      </Link>
      <header className="category-header">
        <h1>{post.title}</h1>
        {post.date && (
          <time dateTime={post.date} className="post-date">
            {post.date}
          </time>
        )}
      </header>
      <article>
        <MarkdownContent source={post.body} />
      </article>
    </div>
  );
}
