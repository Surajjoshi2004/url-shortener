import express from "express"

import { shortenUrl, redirectUrl} from "../controllers/urlController.js"

const router = express.router


router.post("shorten", shortenUrl)

router.get("/:shortCode", redirectUrl)


export default router