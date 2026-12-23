import Link from 'next/link';
import { getPosts } from '../../lib/content.mjs';

export const metadata = {
  title: 'blog',
  description: 'collection of old personal notes and new blog posts',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  const posts = getPosts();

  return (
    <div className="category-page">
      <h1 className="page-title sr-only">blog</h1>
      {posts.length === 0 ? (
        <p className="category-lead">no posts yet.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.slug} className="post-item">
              <div className="post-row">
                <Link href={`/blog/${post.slug}`} className="post-title">
                  {post.title}
                </Link>
                {post.date && (
                  <time dateTime={post.date} className="post-date">
                    {post.date}
                  </time>
                )}
              </div>
              {post.summary && <p className="post-summary">{post.summary}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
