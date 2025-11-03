// _aio.js
const AIO_USERNAME = process.env.AIO_USERNAME; // set di Netlify Env
const AIO_KEY = process.env.AIO_KEY;

export async function pushFeed(feed, value) {
  const url = `https://io.adafruit.com/api/v2/${AIO_USERNAME}/feeds/${encodeURIComponent(feed)}/data`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "X-AIO-Key": AIO_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ value })
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`AIO error: ${res.status} ${txt}`);
  }
  return res.json();
}
