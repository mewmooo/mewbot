import { pushFeed } from "./_aio.js";

export async function handler(event) {
  try {
    const { m } = event.queryStringParameters || {};
    if (!m || !["auto","eyes","clock"].includes(m))
      return { statusCode: 400, body: "param m=auto|eyes|clock" };

    await pushFeed("mewbot.mode", m);
    return { statusCode: 200, body: `OK mode=${m}` };
  } catch (e) {
    return { statusCode: 500, body: String(e) };
  }
}
