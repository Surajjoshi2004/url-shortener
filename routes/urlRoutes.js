import express from "express";
import { shorten, redirect } from "../controllers/urlController.js";
import { validateUrl } from "../middlewares/validateUrl.js";

const router = express.Router();

router.post("/shorten", validateUrl, shorten);

router.get("/:shortCode", redirect);

export default router;