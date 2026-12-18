import Link from 'next/link';
import JsonLd from './JsonLd';
import MarkdownContent from './MarkdownContent';
import { getAbout, getPosts } from '../lib/content.mjs';
import { creator, homepageUrl, siteDescription } from '../lib/seo.mjs';

export const metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const about = getAbout();
  const recentPosts = getPosts().slice(0, 2);

  return (
    <div className="category-page">
      <JsonLd data={{
        '@graph': [
          { '@type': 'WebSite', name: creator.name, url: homepageUrl, alternateName: 'mdpham.net' },
          {
            '@type': 'ProfilePage',
            url: homepageUrl,
            description: siteDescription,
            mainEntity: creator,
          },
        ],
      }} />
      <h1 className="sr-only">about me</h1>
      <article>
        <MarkdownContent
          source={about.body}
          birthdate={about.birthdate}
          name={about.name}
          onlineName={about.onlineName}
        />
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
