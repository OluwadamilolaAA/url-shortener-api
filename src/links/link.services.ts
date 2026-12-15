import Link from "./link.model.js";
import generateCode from "../utils/generate-code.js";
import { linkSync } from "node:fs";

interface CreateLinkInput {
    originalUrl: string
}

const createShortLink = async (input: CreateLinkInput) => {
    const shortCode = generateCode()

    const link = await Link.create({
        originalUrl: input.originalUrl,
        shortCode
    })

    return link;
}

const redirectLink = async (code: string) => {
    const link = await Link.findOneAndUpdate({
        shortCode: code,
        $or: [
            { expiresAt: null },
            { expiresAt: { $gt: new Date() } }
        ],
    },

        {
            $inc: { clicks: 1 }
        },

        {
            new: true
        }
    )

    return link;
}

const getLinkStats = async(code: string) => {
    const link = await Link.findOne({shortCode: code})
    return link;
}

export { createShortLink, redirectLink, getLinkStats }