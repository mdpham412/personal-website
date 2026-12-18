import Link from 'next/link';
import MarkdownContent from './MarkdownContent';
import { getAbout, getPosts } from '../lib/content.mjs';

export const metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const about = getAbout();
  const recentPosts = getPosts().slice(0, 2);

  return (
    <div className="category-page">
      <h1 className="sr-only">about me</h1>
      <article>
        <MarkdownContent source={about.body} birthdate={about.birthdate} name={about.name} />
      </article>
      {recentPosts.length > 0 && (
        <section className="recent-posts">
          <div className="recent-posts-header">
            <h2>recent posts</h2>
            <Link href="/blog" className="all-posts-link">
              all posts &rarr;
            </Link>
          </div>
          <ul className="post-list">
            {recentPosts.map((post) => (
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
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
