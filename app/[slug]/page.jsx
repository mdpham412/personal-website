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
    alternates: { canonical: `/${category.slug}` },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <div className="category-page">
      <h1 className="page-title sr-only">{category.title}</h1>
      <article>
        <MarkdownContent source={category.body} />
      </article>
    </div>
  );
}
