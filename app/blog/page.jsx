import Link from 'next/link';
import { getPosts } from '../../lib/content.mjs';

export const metadata = {
  title: 'blog',
  description: 'notes and posts',
};

export default function BlogIndexPage() {
  const posts = getPosts();

  return (
    <div className="category-page">
      <Link href="/" className="back-link">
        &larr; back
      </Link>
      <header className="category-header">
        <h1>blog</h1>
        <p className="category-lead">notes and posts</p>
      </header>
      {posts.length === 0 ? (
        <p className="category-lead">No posts yet.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.slug} className="post-item">
              <div className="post-row">
                <Link href={`/blog/${post.slug}`} className="post-title">
                  {post.title}
                </Link>
                {post.date && <time className="post-date">{post.date}</time>}
              </div>
              {post.summary && <p className="post-summary">{post.summary}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
