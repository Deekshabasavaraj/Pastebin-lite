const { nanoid } = require("nanoid");
const pasteModel = require("../models/pasteModel");

const createPaste = async (req, res) => {
    try {
        const {
            content,
            syntax = "text",
            visibility = "public",
            expiresAt = null,
        } = req.body;

        // 1️⃣ Validation
        if (!content || content.trim().length === 0) {
            return res.status(400).json({ error: "Paste content is required" });
        }

        // 2️⃣ Generate unique ID
        const pasteId = nanoid(10);

        // 3️⃣ Save to DB
        const paste = await pasteModel.createPaste({
            id: pasteId,
            content,
            syntax,
            visibility,
            expiresAt,
            userId: null, // guest for now
        });

        // 4️⃣ Decide response type (THIS IS THE PART YOU ASKED ABOUT)
        if (req.headers.accept && req.headers.accept.includes("text/html")) {
            return res.redirect(`/paste/${paste.id}`);
        }

        // 5️⃣ API response (Postman, curl, etc.)
        res.status(201).json({
            message: "Paste created",
            url: `/paste/${paste.id}`,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create paste" });
    }
};

const getPaste = async (req, res) => {
    try {
        const { id } = req.params;

        // 1️⃣ Fetch paste from DB
        const paste = await pasteModel.getPasteById(id);

        if (!paste) {
            return res.status(404).json({ error: "Paste not found" });
        }

        // 2️⃣ Expiry check
        if (paste.expires_at && new Date() > paste.expires_at) {
            return res.status(410).json({ error: "Paste has expired" });
        }

        // 3️⃣ Visibility check
        if (paste.visibility === "private") {
            return res.status(403).json({ error: "This paste is private" });
        }

        // 4️⃣ Decide response type (THIS PART)
        if (req.headers.accept && req.headers.accept.includes("text/html")) {
            return res.render("paste", { paste });
        }

        // 5️⃣ API response
        res.json(paste);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch paste" });
    }
};

module.exports = {
    createPaste,
    getPaste,
};
