import redis from "./config/redis.js";

await redis.set("name", "Suraj");

const value = await redis.get("name");

await redis.set("boly", "Boy");

await redis.set("name", "jatin",
    {
        EX: 10
    }
);

console.log(await redis.get("name"))

console.log(await redis.get("name"));

console.log(value)

await redis.quit();
