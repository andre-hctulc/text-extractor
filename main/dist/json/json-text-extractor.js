import { TextExtractor } from "../base/text-extractor.js";
export class JSONTextExtractor extends TextExtractor {
    constructor() {
        super("json");
    }
    canExtract(file) {
        return file.type.includes("application/json") || file.type.includes("text/json");
    }
    async extractText(file) {
        return file.text();
    }
}
