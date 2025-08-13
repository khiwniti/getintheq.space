import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category_id = searchParams.get('category_id');
    const limit = searchParams.get('limit');

    const filters: any = {};
    if (status && status !== 'all') filters.status = status;
    if (category_id && category_id !== 'all') filters.category_id = parseInt(category_id);
    if (limit) filters.limit = parseInt(limit);

    const posts = await DatabaseService.getBlogPosts(filters);
    
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Generate slug from title if not provided
    const slug = body.slug || body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    // Calculate reading time (rough estimate: 200 words per minute)
    const wordCount = body.content.split(/\s+/).length;
    const reading_time = Math.ceil(wordCount / 200);
    
    const query = `
      INSERT INTO blog_posts (
        title, slug, excerpt, content, featured_image, status, author_id,
        category_id, tags, meta_title, meta_description, reading_time
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `;
    
    const values = [
      body.title,
      slug,
      body.excerpt,
      body.content,
      body.featured_image,
      body.status || 'draft',
      body.author_id || 1, // Default to admin user
      body.category_id,
      JSON.stringify(body.tags || []),
      body.meta_title || body.title,
      body.meta_description || body.excerpt,
      reading_time
    ];
    
    const result = await DatabaseService.query(query, values);
    
    // If publishing, set published_at
    if (body.status === 'published') {
      const updateQuery = `
        UPDATE blog_posts 
        SET published_at = CURRENT_TIMESTAMP 
        WHERE id = $1
        RETURNING *
      `;
      const updatedResult = await DatabaseService.query(updateQuery, [result.rows[0].id]);
      return NextResponse.json(updatedResult.rows[0]);
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error creating blog post:', error);
    return NextResponse.json(
      { error: 'Failed to create blog post' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    // Recalculate reading time if content changed
    const reading_time = updateData.content 
      ? Math.ceil(updateData.content.split(/\s+/).length / 200)
      : undefined;
    
    let query = `
      UPDATE blog_posts 
      SET title = $1, excerpt = $2, content = $3, featured_image = $4, 
          status = $5, category_id = $6, tags = $7, meta_title = $8, 
          meta_description = $9, updated_at = CURRENT_TIMESTAMP
    `;
    
    let values = [
      updateData.title,
      updateData.excerpt,
      updateData.content,
      updateData.featured_image,
      updateData.status,
      updateData.category_id,
      JSON.stringify(updateData.tags || []),
      updateData.meta_title,
      updateData.meta_description
    ];
    
    if (reading_time) {
      query += `, reading_time = $${values.length + 1}`;
      values.push(reading_time);
    }
    
    // Handle publishing
    if (updateData.status === 'published') {
      query += `, published_at = COALESCE(published_at, CURRENT_TIMESTAMP)`;
    }
    
    query += ` WHERE id = $${values.length + 1} RETURNING *`;
    values.push(id);
    
    const result = await DatabaseService.query(query, values);
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating blog post:', error);
    return NextResponse.json(
      { error: 'Failed to update blog post' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Blog post ID is required' },
        { status: 400 }
      );
    }
    
    const query = 'DELETE FROM blog_posts WHERE id = $1 RETURNING id';
    const result = await DatabaseService.query(query, [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Blog post not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return NextResponse.json(
      { error: 'Failed to delete blog post' },
      { status: 500 }
    );
  }
}
