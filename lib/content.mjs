import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const siteUrl = 'https://mdpham.net';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const BLOG_DIR = path.join(CONTENT_DIR, 'blog');
const SLUG_PATTERN = /^[a-z0-9-]+$/i;

function formatDate(value) {
  if (!value) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function readCategoryFile(filePath, slug) {
  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
  return {
    slug,
    title: data.title || slug.replace(/-/g, ' '),
    summary: data.summary || '',
    order: Number.isFinite(Number(data.order)) ? Number(data.order) : Infinity,
    body: content.trim(),
  };
}

function readPostFile(filePath, slug) {
  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
  return {
    slug,
    title: data.title || slug.replace(/-/g, ' '),
    summary: data.summary || '',
    date: formatDate(data.date),
    body: content.trim(),
  };
}

export function getAbout() {
  const filePath = path.join(CONTENT_DIR, 'index.md');
  if (!fs.existsSync(filePath)) {
    return { title: 'about me', name: '', onlineName: '', birthdate: '', body: '' };
  }
  const { data, content } = matter(fs.readFileSync(filePath, 'utf8'));
  return {
    title: data.title || 'about me',
    name: data.name || '',
    onlineName: data.online_name || '',
    birthdate: formatDate(data.birthdate),
    body: content.trim(),
  };
}

export function getCategories() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.md') && file !== 'index.md' && file !== 'blog.md')
    .map((file) => readCategoryFile(path.join(CONTENT_DIR, file), file.slice(0, -3)))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getCategory(slug) {
  if (!SLUG_PATTERN.test(slug) || slug === 'index' || slug === 'blog') return null;
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return readCategoryFile(filePath, slug);
}

export function getPosts() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => readPostFile(path.join(BLOG_DIR, file), file.slice(0, -3)))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPost(slug) {
  if (!SLUG_PATTERN.test(slug)) return null;
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return readPostFile(filePath, slug);
}
