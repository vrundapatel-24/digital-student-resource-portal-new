
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Local demo files folder
const DEMO_FOLDER = path.join(
    __dirname,
    "..",
    "demo-files",
    "courses"
);

// Demo course names
const demoCourses = [
    "Cloud Computing",
    "Software Testing",
    "Information Security",
    "Computer Networks"
];

// GET: List demo courses and files
router.get("/", (req, res) => {
    try {
        const courses = demoCourses.map(name => ({
            name
        }));

        let files = [];

        if (fs.existsSync(DEMO_FOLDER)) {
            demoCourses.forEach(course => {
                const courseFolder = path.join(
                    DEMO_FOLDER,
                    course
                );

                if (!fs.existsSync(courseFolder)) {
                    return;
                }

                const courseFiles = fs.readdirSync(
                    courseFolder,
                    { withFileTypes: true }
                );

                courseFiles.forEach(file => {
                    if (!file.isFile()) return;

                    const fullPath = path.join(
                        courseFolder,
                        file.name
                    );

                    const stats = fs.statSync(fullPath);

                    files.push({
                        course: course,
                        name: file.name,
                        key: `course/${course}/${file.name}`,
                        size: stats.size,
                        lastModified: stats.mtime
                    });
                });
            });
        }

        res.json({
            success: true,
            mode: "demo",
            courses,
            files
        });

    } catch (error) {
        console.error("Demo courses error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to load demo courses."
        });
    }
});


// GET: Generate local file URL for View / Download
router.get("/file-url", (req, res) => {
    try {
        const key = req.query.key;
        const mode = req.query.mode || "view";

        if (!key || !key.startsWith("course/")) {
            return res.status(400).json({
                success: false,
                message: "Invalid file key."
            });
        }

        const relativePath = key.replace(
            /^course\//,
            ""
        );

        const filePath = path.resolve(
            DEMO_FOLDER,
            relativePath
        );

        const rootPath = path.resolve(DEMO_FOLDER);

        if (!filePath.startsWith(rootPath + path.sep)) {
            return res.status(403).json({
                success: false,
                message: "Access denied."
            });
        }

        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
            return res.status(404).json({
                success: false,
                message: "Demo file not found. Add the file to the demo folder."
            });
        }

        const fileName = path.basename(filePath);

        const url =
            `${req.protocol}://${req.get("host")}` +
            `/api/courses/file?key=${encodeURIComponent(key)}` +
            `&mode=${encodeURIComponent(mode)}`;

        res.json({
            success: true,
            url,
            fileName
        });

    } catch (error) {
        console.error("Demo file URL error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to create file URL."
        });
    }
});


// GET: Serve local file
router.get("/file", (req, res) => {
    try {
        const key = req.query.key;
        const mode = req.query.mode || "view";

        if (!key || !key.startsWith("course/")) {
            return res.status(400).send("Invalid file key.");
        }

        const relativePath = key.replace(
            /^course\//,
            ""
        );

        const filePath = path.resolve(
            DEMO_FOLDER,
            relativePath
        );

        const rootPath = path.resolve(DEMO_FOLDER);

        if (!filePath.startsWith(rootPath + path.sep)) {
            return res.status(403).send("Access denied.");
        }

        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
            return res.status(404).send("Demo file not found.");
        }

        const fileName = path.basename(filePath);

        if (mode === "download") {
            res.download(filePath, fileName);
        } else {
            res.sendFile(filePath);
        }

    } catch (error) {
        console.error("Demo file serving error:", error);

        res.status(500).send("Unable to open demo file.");
    }
});

module.exports = router;
