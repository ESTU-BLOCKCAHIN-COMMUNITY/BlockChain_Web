import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { handleUpload } from '@vercel/blob/client';
import { verifySessionToken, ADMIN_COOKIE_NAME } from '../../../lib/auth';

export async function POST(request) {
  const jar = await cookies();
  const authed = verifySessionToken(jar.get(ADMIN_COOKIE_NAME)?.value);
  if (!authed) {
    return NextResponse.json({ error: 'Yetkisiz.' }, { status: 401 });
  }

  const body = await request.json();

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm'],
        addRandomSuffix: true,
        maximumSizeInBytes: 100 * 1024 * 1024,
      }),
      onUploadCompleted: async () => {},
    });
    return NextResponse.json(jsonResponse);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
