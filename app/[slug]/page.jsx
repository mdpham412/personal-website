import { notFound } from 'next/navigation';
import MarkdownContent from '../MarkdownContent';
import { getCategories, getCategory } from '../../lib/content.mjs';

export function generateStaticParams() {
  return getCategories().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.title,
    description: category.summary || undefined,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <div className="category-page">
      <header className="category-header">
        <h1>{category.title}</h1>
      </header>
      <article>
        <MarkdownContent source={category.body} />
      </article>
    </div>
  );
}
