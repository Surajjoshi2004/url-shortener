import redis from "./config/redis.js";
import { redirect } from "./controllers/urlController";

await redis.set("name", "Suraj");

const value = await redis.get("name");

await redis.set("boly", "Boy")

const value = await redis.get(

)

await redis.set("name", "jatin",
    {
    EX, 10
}
);

console.log(await redis.get("name"))

console.log(await redis.get("name"));

console.log(value)

redis.quit();