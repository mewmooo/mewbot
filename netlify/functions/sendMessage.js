import { pushFeed } from "./_aio.js";

export async function handler(event) {
  try {
    const { msg } = event.queryStringParameters || {};
    if (!msg) return { statusCode: 400, body: "param msg required" };

    await pushFeed("mewbot.message", msg);
    return { statusCode: 200, body: "OK" };
  } catch (e) {
    return { statusCode: 500, body: String(e) };
  }
}
