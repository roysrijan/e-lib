import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  console.log('🚀 /api/chat HIT');
  
  try {
    const formData = await req.formData();
    const query = formData.get('query') as string;
    const file = formData.get('file') as File | null;
    
    console.log('Query:', query);
    console.log('File:', file?.name || 'NONE');

    // Forward to FastAPI backend
    const backendData = {
      query: query,
      session_id: 'web-session'
    };

    const backendRes = await fetch('http://18.205.162.89:8010/api/chat', {
      method: 'POST',
      body: formData,  // Send the original formData with file
    });

    console.log('Backend status:', backendRes.status);
    
    if (!backendRes.ok) {
      throw new Error(`Backend error: ${backendRes.status}`);
    }

    const data = await backendRes.json();
    console.log('Backend response OK:', data);

    return NextResponse.json(data);
    
  } catch (error: any) {
    console.error('❌ ERROR:', error.message);
    return NextResponse.json(
      { 
        answer: 'Backend not responding. Check FastAPI on port 8000.', 
        sources: [] 
      }, 
      { status: 500 }
    );
  }
}
