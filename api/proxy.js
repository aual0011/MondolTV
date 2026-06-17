// Vercel Serverless Function: HTTPS-to-HTTP Stream Proxy
// Bypasses browser Mixed Content blocking by fetching HTTP streams server-side and piping them over HTTPS.

module.exports = async (req, res) => {
  const { url } = req.query;
  if (!url) {
    return res.status(400).send('Missing url parameter');
  }

  let targetUrl = url;
  
  // Base64 decode check (aHR0c is 'http', aHR0cHM is 'https' in base64)
  if (url.startsWith('aHR0c')) {
    try {
      targetUrl = Buffer.from(url, 'base64').toString('utf-8');
    } catch (e) {
      return res.status(400).send('Invalid encoding');
    }
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': '*/*',
        'Accept-Language': 'en-US,en;q=0.9',
        'Origin': new URL(targetUrl).origin,
        'Referer': new URL(targetUrl).origin + '/'
      }
    });

    if (!response.ok) {
      return res.status(response.status).send(`Failed to fetch stream: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type') || '';
    
    // Set CORS and Cache Control headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

    const isPlaylist = targetUrl.endsWith('.m3u8') || 
                       contentType.includes('application/x-mpegURL') || 
                       contentType.includes('vnd.apple.mpegurl') || 
                       contentType.includes('application/vnd.apple.mpegurl');

    if (isPlaylist) {
      const body = await response.text();
      // Get the base directory path of the playlist to resolve relative URLs
      const parentUrl = targetUrl.substring(0, targetUrl.lastIndexOf('/') + 1);
      
      const lines = body.split('\n');
      const rewrittenLines = lines.map(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) {
          return line;
        }
        
        // Resolve relative paths inside the playlist
        let absoluteUrl = trimmed;
        if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
          absoluteUrl = new URL(trimmed, parentUrl).toString();
        }
        
        // Base64 encode the absolute URL and proxy it
        const base64Url = Buffer.from(absoluteUrl).toString('base64');
        return `/api/proxy?url=${base64Url}`;
      });

      res.setHeader('Content-Type', 'application/x-mpegURL');
      return res.status(200).send(rewrittenLines.join('\n'));
    } else {
      // For binary video segment chunks (.ts files)
      res.setHeader('Content-Type', contentType || 'video/MP2T');
      
      if (response.body) {
        const { Readable } = require('stream');
        // If it is a web ReadableStream (standard fetch in Node 18+)
        if (typeof response.body.getReader === 'function') {
          Readable.fromWeb(response.body).pipe(res);
          return;
        }
        // If it is already a Node.js Readable stream
        if (typeof response.body.pipe === 'function') {
          response.body.pipe(res);
          return;
        }
      }

      // Fallback for non-streamable bodies
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      return res.status(200).send(buffer);
    }
  } catch (error) {
    console.error('Proxy server error:', error);
    return res.status(500).send(`Proxy server error: ${error.message}`);
  }
};
