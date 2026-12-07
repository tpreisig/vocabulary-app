import express from "express";

const router = express.Router();

const { default: data } = await import(
    "../../data/vocabulary.json",
    { with: { type: "json" } }
);

// Validate the fields required for lookup and display.
if (
    !Array.isArray(data) ||
    data.some(
        (entry) =>
            !entry ||
            typeof entry.word !== "string" ||
            entry.word.trim() === "" ||
            typeof entry.meaning !== "string"
    )
) {
    throw new Error("Invalid vocabulary data");
}

const byWord = new Map(data.map((entry) => [entry.word, entry]));

if (byWord.size !== data.length) {
    throw new Error("Duplicate vocabulary words");
}

router.get("/", (req, res) => {
    const requestedWord = req.query.word;

    if (
        requestedWord !== undefined &&
        (typeof requestedWord !== "string" || requestedWord.trim() === "")
    ) {
        return res.status(400).send("word must be a non-empty string");
    }

    const selected =
        requestedWord === undefined
            ? data[0] ?? null
            : byWord.get(requestedWord);

    if (requestedWord !== undefined && !selected) {
        return res.status(404).send("Word not found");
    }

    return res.render("index", {
        vocX: selected,
        words: data,
    });
});

export default router;
