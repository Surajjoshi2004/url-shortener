import express from "express";
import { shorten, redirect, getAnalytics } from "../controllers/urlController.js";
import { validateUrl } from "../middlewares/validateUrl.js";

const router = express.Router();

router.post("/shorten", validateUrl, shorten);

router.get("/:shortCode", redirect);

router.get("/analytics/:shortCode",getAnalytics);

export default router;