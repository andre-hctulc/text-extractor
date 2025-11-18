import { TextExtractor } from "../base/text-extractor.js";
import Tesseract from "tesseract.js";
const IMG = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/bmp",
    "image/tiff",
    "image/svg+xml",
];
export class TesseractTextExtractor extends TextExtractor {
    constructor() {
        super("tesseract");
    }
    canExtract(file) {
        return IMG.includes(file.type);
    }
    async extractText(file) {
        const { data: { text }, } = await Tesseract.recognize(file, "eng");
        return text;
    }
}
