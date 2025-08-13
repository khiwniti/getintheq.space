import { NextRequest, NextResponse } from 'next/server';

// Mock blog data - replace with actual blog API or database
const mockBlogPosts = [
  {
    id: '1',
    title: 'Getting Started with Next.js and TypeScript',
    excerpt: 'Learn how to build modern web applications with Next.js and TypeScript for better developer experience.',
    category: 'Web Development',
    readTime: 8,
    publishedAt: '2024-01-15',
    slug: 'getting-started-nextjs-typescript'
  },
  {
    id: '2',
    title: 'Building Scalable APIs with Node.js',
    excerpt: 'Best practices for creating robust and scalable APIs using Node.js and Express.',
    category: 'Backend Development',
    readTime: 12,
    publishedAt: '2024-01-10',
    slug: 'building-scalable-apis-nodejs'
  },
  {
    id: '3',
    title: 'Modern Frontend Development with React',
    excerpt: 'Exploring the latest React features and best practices for modern frontend development.',
    category: 'Frontend Development',
    readTime: 10,
    publishedAt: '2024-01-05',
    slug: 'modern-frontend-development-react'
  }
];

export async function GET(request: NextRequest) {
  try {
    // Simulate a small delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return NextResponse.json(mockBlogPosts);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch blog posts" }, { status: 500 });
  }
}