import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const README_PATH = path.join(ROOT, "README.md");

const IGNORE_NAMES = new Set([
    ".git",
    ".github",
    "node_modules",
    "scripts",
    ".DS_Store",
]);

const PREFERRED_ORDER = ["Basics", "Intermediate", "Hard"];

function listDirs(dirPath) {
    return fs
        .readdirSync(dirPath, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !IGNORE_NAMES.has(entry.name))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function orderTopLevelDirs(dirs) {
    const rank = new Map(PREFERRED_ORDER.map((name, i) => [name.toLowerCase(), i]));
    return [...dirs].sort((a, b) => {
        const ra = rank.has(a.toLowerCase()) ? rank.get(a.toLowerCase()) : Number.MAX_SAFE_INTEGER;
        const rb = rank.has(b.toLowerCase()) ? rank.get(b.toLowerCase()) : Number.MAX_SAFE_INTEGER;
        if (ra !== rb) return ra - rb;
        return a.localeCompare(b, undefined, { sensitivity: "base" });
    });
}

function encodeRelPath(relParts) {
    return "./" + relParts.map((part) => encodeURIComponent(part)).join("/");
}

function buildNavigation(rootDir) {
    const lines = ["## 🧭 Problem Navigation", ""];
    const topDirs = orderTopLevelDirs(listDirs(rootDir));

    for (const level1 of topDirs) {
        lines.push(`### ${level1}`, "");
        const level1Path = path.join(rootDir, level1);
        const level2Dirs = listDirs(level1Path);

        for (const level2 of level2Dirs) {
            lines.push(`#### ${level2}`, "");
            const level2Path = path.join(level1Path, level2);
            const level3Dirs = listDirs(level2Path);

            if (level3Dirs.length === 0) {
                continue;
            }

            for (const level3 of level3Dirs) {
                lines.push(`- **${level3.toUpperCase()}**`);
                const level3Path = path.join(level2Path, level3);
                const problems = listDirs(level3Path);

                for (const problem of problems) {
                    const problemPath = path.join(level3Path, problem);
                    const relParts = [level1, level2, level3, problem];
                    const baseHref = encodeRelPath(relParts);

                    const links = [`[Folder](${baseHref})`];
                    const candidates = [
                        ["solution.js", "Solution"],
                        ["test.js", "Tests"],
                        ["README.md", "Notes"],
                    ];

                    for (const [fileName, label] of candidates) {
                        if (fs.existsSync(path.join(problemPath, fileName))) {
                            links.push(`[${label}](${baseHref}/${encodeURIComponent(fileName)})`);
                        }
                    }

                    lines.push(`  - **${problem}** — ${links.join(" | ")}`);
                }
                lines.push("");
            }
        }
    }

    return lines.join("\n").trimEnd();
}

function buildTreeLines(dirPath, prefix = "") {
    const entries = listDirs(dirPath);
    const output = [];

    entries.forEach((name, idx) => {
        const isLast = idx === entries.length - 1;
        const connector = isLast ? "└── " : "├── ";
        output.push(`${prefix}${connector}${name}`);

        const childPath = path.join(dirPath, name);
        const childPrefix = prefix + (isLast ? "    " : "│   ");
        output.push(...buildTreeLines(childPath, childPrefix));
    });

    return output;
}

function buildFolderStructure(rootDir) {
    const topDirs = orderTopLevelDirs(listDirs(rootDir));
    const lines = ["## Folder Structure", "", "```text"];

    topDirs.forEach((topName, idx) => {
        const isLastTop = idx === topDirs.length - 1;
        const topConnector = isLastTop ? "└── " : "├── ";
        lines.push(`${topConnector}${topName}/`);

        const childPrefix = isLastTop ? "    " : "│   ";
        lines.push(...buildTreeLines(path.join(rootDir, topName), childPrefix));
    });

    lines.push("```");
    return lines.join("\n");
}

function updateReadme() {
    const header = [
        "# Problem_Solving",
        "",
        "Practicing technical problems using javascript",
        "",
    ].join("\n");

    const nav = buildNavigation(ROOT);
    const structure = buildFolderStructure(ROOT);
    const nextContent = `${header}${nav}\n\n${structure}\n`;

    fs.writeFileSync(README_PATH, nextContent, "utf8");
    console.log("Updated README.md");
}

updateReadme();