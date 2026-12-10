import Link from 'next/link';
import MarkdownContent from './MarkdownContent';
import { getAbout, getPosts } from '../lib/content.mjs';

export default function HomePage() {
  const about = getAbout();
  const recentPosts = getPosts().slice(0, 5);

  return (
    <div className="category-page">
      <article>
        <MarkdownContent source={about.body} birthdate={about.birthdate} name={about.name} />
      </article>
      <section className="recent-posts">
        <h2>recent posts</h2>
        {recentPosts.length === 0 ? (
          <p className="category-lead">No posts yet.</p>
        ) : (
          <ul className="post-list">
            {recentPosts.map((post) => (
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
      </section>
    </div>
  );
}
