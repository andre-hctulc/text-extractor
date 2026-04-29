import { DefaultExtractor } from "../base/importer.js";
import { TextExtractor } from "../base/text-extractor.js";

const RAW = new Set([
    "text/plain",
    "application/javascript",
    "application/x-python-code",
    "text/x-python",
    "application/x-sh",
    "application/sql",
    "application/json",
    "application/xml",
    "application/typescript",
    "text/typescript",
    "text/csv",
    "text/html",
    "text/css",
    "text/markdown",
    "text/x-markdown",
    "text/x-c",
    "text/x-c++",
    "text/x-java-source",
    "text/x-rust",
    "text/x-shellscript",
    "application/x-yaml",
    "application/x-toml",
]);

export class RawTextExtractor extends TextExtractor {
    constructor() {
        super(DefaultExtractor.RAW);
    }

    override readonly priority = 10;

    override canExtract(file: File) {
        return RAW.has(file.type);
    }

    override async extractText(file: File): Promise<string> {
        return file.text();
    }
}
