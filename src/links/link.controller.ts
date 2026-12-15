import type { Request, Response } from "express";
import * as linkService from "./link.services.js"

export const createShortenLink = async (req: Request, res: Response) => {
    const link = await linkService.createShortLink({originalUrl: req.body.url})

    const baseUrl = process.env.BASE_URL || "http://localhost:3000";

    const shortUrl = `${baseUrl}/api/${link.shortCode}`;

    res.status(201).json({
        shortUrl,
        code: link.shortCode,
    });
}

export const redirectLink = async (req: Request, res: Response) => {
    const code = req.params.code;

    if (typeof code !== "string") {
        res.status(400).json({
            error: "Invalid short code"
        });
        return;
    }

    const link = await linkService.redirectLink(code);

    if (!link) {
        res.status(404).json({
            error: "Link not found"
        });
        return;
    }

    res.redirect(302, link.originalUrl);
}

export const getLinkStats = async (req: Request, res: Response) => {
    const code = req.params.code;

    if (typeof code !== "string") {
        res.status(400).json({
            error: "Invalid short code"
        });
        return;
    }

    const link = await linkService.getLinkStats(code);

    if (!link) {
        res.status(404).json({
            error: "Link not found"
        });
        return;
    }

    res.status(200).json({
        code: link.shortCode,
        originalUrl: link.originalUrl,
        clicks: link.clicks,
        createdAt: link.createdAt,
    });
}