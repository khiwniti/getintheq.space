import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database-service';
import { AuthService } from '@/lib/auth';

export const GET = AuthService.requireAuth(async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const featured = searchParams.get('featured');
    const limit = searchParams.get('limit');

    const filters: any = {};
    if (status && status !== 'all') filters.status = status;
    if (featured !== null) filters.featured = featured === 'true';
    if (limit) filters.limit = parseInt(limit);

    const projects = await DatabaseService.getProjects(filters);

    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const query = `
      INSERT INTO projects (
        title, description, long_description, github_url, demo_url, 
        image_url, technologies, category, status, featured, sort_order
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `;
    
    const values = [
      body.title,
      body.description,
      body.long_description,
      body.github_url,
      body.demo_url,
      body.image_url,
      JSON.stringify(body.technologies || []),
      body.category,
      body.status || 'draft',
      body.featured || false,
      body.sort_order || 0
    ];
    
    const result = await DatabaseService.query(query, values);
    
    // Fetch GitHub data if URL provided
    if (body.github_url) {
      try {
        const urlParts = body.github_url.split('/');
        const owner = urlParts[urlParts.length - 2];
        const repo = urlParts[urlParts.length - 1];
        
        const githubResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
          headers: {
            'Authorization': `token ${process.env.GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
          },
        });
        
        if (githubResponse.ok) {
          const githubData = await githubResponse.json();
          
          // Update project with GitHub data
          const updateQuery = `
            UPDATE projects 
            SET github_data = $1, updated_at = CURRENT_TIMESTAMP
            WHERE id = $2
            RETURNING *
          `;
          
          const githubInfo = {
            stars: githubData.stargazers_count,
            forks: githubData.forks_count,
            language: githubData.language,
            updated_at: githubData.updated_at,
            description: githubData.description
          };
          
          const updatedResult = await DatabaseService.query(updateQuery, [
            JSON.stringify(githubInfo),
            result.rows[0].id
          ]);
          
          return NextResponse.json(updatedResult.rows[0]);
        }
      } catch (githubError) {
        console.error('Error fetching GitHub data:', githubError);
        // Continue without GitHub data
      }
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    const query = `
      UPDATE projects 
      SET title = $1, description = $2, long_description = $3, github_url = $4, 
          demo_url = $5, image_url = $6, technologies = $7, category = $8, 
          status = $9, featured = $10, updated_at = CURRENT_TIMESTAMP
      WHERE id = $11
      RETURNING *
    `;
    
    const values = [
      updateData.title,
      updateData.description,
      updateData.long_description,
      updateData.github_url,
      updateData.demo_url,
      updateData.image_url,
      JSON.stringify(updateData.technologies || []),
      updateData.category,
      updateData.status,
      updateData.featured,
      id
    ];
    
    const result = await DatabaseService.query(query, values);
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { error: 'Failed to update project' },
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
        { error: 'Project ID is required' },
        { status: 400 }
      );
    }
    
    const query = 'DELETE FROM projects WHERE id = $1 RETURNING id';
    const result = await DatabaseService.query(query, [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}
