import Link from 'next/link';
import MarkdownContent from './MarkdownContent';
import { getAbout, getCategories } from '../lib/content.mjs';

export default function HomePage() {
  const about = getAbout();
  const categories = getCategories();

  return (
    <div className="home">
      <h1>{about.title}</h1>
      <MarkdownContent source={about.body} className="markdown home-intro" />
      <nav aria-label="Subcategories" className="categories">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/${cat.slug}`} className="category-link">
            <span className="category-title">
              <em>
                <strong>{cat.title}</strong>
              </em>
            </span>
            {cat.summary && <span className="category-summary">{cat.summary}</span>}
          </Link>
        ))}
        <Link href="/blog" className="category-link">
          <span className="category-title">
            <em>
              <strong>blog</strong>
            </em>
          </span>
          <span className="category-summary">Notes and posts</span>
        </Link>
      </nav>
    </div>
  );
}
