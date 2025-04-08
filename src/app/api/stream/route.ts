// app/api/stream/route.ts
export async function GET() {
  try {
    const username = 'admin';
    const password = 'admin';
    const basicAuth = Buffer.from(`${username}:${password}`).toString('base64');

    const cameraStreamUrl = 'http://192.168.151.154:8081/video';

    const response = await fetch(cameraStreamUrl, {
      headers: {
        'Authorization': `Basic ${basicAuth}`,
      },
    });

    if (!response.ok || !response.body) {
      return new Response('Failed to fetch image', { status: response.status });
    }

    const contentType = response.headers.get('Content-Type') || 'image/jpeg';

    return new Response(response.body, {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
      },
    });
  } catch (err) {
    console.error('Error proxying image:', err);
    return new Response('Internal Server Error', { status: 500 });
  }
}
