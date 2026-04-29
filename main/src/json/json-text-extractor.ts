import { DefaultExtractor } from "../base/importer.js";
import { TextExtractor } from "../base/text-extractor.js";

export class JSONTextExtractor extends TextExtractor {
    constructor() {
        super(DefaultExtractor.JSON);
    }

    override canExtract(file: File) {
        return file.type.includes("application/json") || file.type.includes("text/json");
    }

    override async extractText(file: File): Promise<string> {
        return file.text();
    }
}
