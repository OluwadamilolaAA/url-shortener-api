import { Router } from "express";
import { shortenUrlSchema } from "./link.validator.js";
import { createShortenLink, getLinkStats, redirectLink } from "./link.controller.js";
import validate from "../middleware/validate.middleware.js";


const router = Router();

router.post("/shorten", validate(shortenUrlSchema), createShortenLink);
router.get("/stats/:code", getLinkStats);
router.get("/:code", redirectLink);


export default router;