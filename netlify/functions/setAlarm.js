import { pushFeed } from "./_aio.js";

export async function handler(event) {
  try {
    const { hour, minute } = event.queryStringParameters || {};
    if (hour == null || minute == null)
      return { statusCode: 400, body: "param hour & minute required" };

    await pushFeed("mewbot.alarm_hour",  Number(hour));
    await pushFeed("mewbot.alarm_minute",Number(minute));
    return { statusCode: 200, body: `OK alarm ${hour}:${minute}` };
  } catch (e) {
    return { statusCode: 500, body: String(e) };
  }
}
