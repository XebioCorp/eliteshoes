import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { productId, imageUrl } = await request.json();
    
    // Caminos absolutos basados en process.cwd()
    const filePath = path.join(process.cwd(), '..', 'selected_main_images.json');
    let selections: Record<string, string> = {};
    
    if (fs.existsSync(filePath)) {
      selections = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
    
    selections[productId] = imageUrl;
    
    fs.writeFileSync(filePath, JSON.stringify(selections, null, 2), 'utf-8');
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error guardando imagen:', error);
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}
