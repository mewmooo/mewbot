// netlify/functions/_aio.js
const AIO_USERNAME = process.env.AIO_USERNAME?.trim();
const AIO_KEY = process.env.AIO_KEY?.trim();

export async function pushFeed(feed, value) {
  if (!AIO_USERNAME || !AIO_KEY) {
    return { statusCode: 500, body: "Missing AIO credentials" };
  }

  const url = `https://io.adafruit.com/api/v2/${AIO_USERNAME}/feeds/${feed}/data`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-AIO-Key": AIO_KEY,
    },
    body: JSON.stringify({ value }),
  });

  const text = await res.text();
  return { statusCode: res.status, body: text };
}
