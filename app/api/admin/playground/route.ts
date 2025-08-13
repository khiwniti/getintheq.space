import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/database-service';
import { AuthService } from '@/lib/auth';

export const GET = AuthService.requireAuth(async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const featured = searchParams.get('featured');

    const filters: any = {};
    if (status && status !== 'all') filters.status = status;
    if (featured !== null) filters.featured = featured === 'true';

    const projects = await DatabaseService.getPlaygroundProjects(filters);
    
    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching playground projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch playground projects' },
      { status: 500 }
    );
  }
});

export const POST = AuthService.requireAuth(async (request: NextRequest) => {
  try {
    const body = await request.json();
    
    const project = await DatabaseService.createPlaygroundProject(body);
    
    return NextResponse.json(project);
  } catch (error) {
    console.error('Error creating playground project:', error);
    return NextResponse.json(
      { error: 'Failed to create playground project' },
      { status: 500 }
    );
  }
});

export const PUT = AuthService.requireAuth(async (request: NextRequest) => {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    const project = await DatabaseService.updatePlaygroundProject(id, updateData);
    
    if (!project) {
      return NextResponse.json(
        { error: 'Playground project not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(project);
  } catch (error) {
    console.error('Error updating playground project:', error);
    return NextResponse.json(
      { error: 'Failed to update playground project' },
      { status: 500 }
    );
  }
});

export const DELETE = AuthService.requireAuth(async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      );
    }
    
    const query = 'DELETE FROM playground_projects WHERE id = $1 RETURNING id';
    const result = await DatabaseService.query(query, [id]);
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Playground project not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting playground project:', error);
    return NextResponse.json(
      { error: 'Failed to delete playground project' },
      { status: 500 }
    );
  }
});
