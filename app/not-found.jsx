import Link from 'next/link';

export const metadata = {
  title: '404',
  description: 'page not found.',
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <div className="category-page">
      <header className="category-header">
        <h1>404</h1>
        <p className="category-lead">page not found.</p>
      </header>
      <Link href="/" className="back-link">
        &larr; back home
      </Link>
    </div>
  );
}
