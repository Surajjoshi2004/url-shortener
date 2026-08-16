import express from "express";
import { shorten, redirect, getAnalytics,update } from "../controllers/urlController.js";
import { validateUrl } from "../middlewares/validateUrl.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/shorten",protect,  validateUrl, shorten);

router.get("/:shortCode", redirect);

router.get("/analytics/:shortCode", protect, getAnalytics);

router.patch("/:shortCode", protect,validateUrl,update)

export default router;