import fs from "fs/promises";
import { nanoid } from "nanoid";

export async function getAllUrls() {
    const text = await fs.readFile("urls.json", "utf-8");

    return text.trim() === "" ? [] : JSON.parse(text);
}

export async function saveAllUrls(urls) {
    await fs.writeFile(
        "urls.json",
        JSON.stringify(urls, null, 2)
    );
}

export async function createShortUrl(url) {
    const urls = await getAllUrls();

    const check = urls.find(item => item.url === url);

    if (check) {
        return {
            alreadyExists: true,
            data: check
        };
    }

    const shortCode = nanoid(6);

    const newUrl = {
        shortCode,
        url
    };

    urls.push(newUrl);

    await saveAllUrls(urls);

    return {
        alreadyExists: false,
        data: newUrl
    };
}

export async function findUrlByShortCode(shortCode) {
    const urls = await getAllUrls();

    return urls.find(item => item.shortCode === shortCode) || null;
}