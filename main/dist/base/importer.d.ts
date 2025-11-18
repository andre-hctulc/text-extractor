import { TextExtractor } from "./text-extractor.js";
export declare enum DefaultExtractor {
    JSON = "@repo/langchain-text-extractor/json",
    PDF = "@repo/langchain-text-extractor/pdf",
    RAW = "@repo/langchain-text-extractor/raw",
    SHEET = "@repo/langchain-text-extractor/xlsx",
    IMAGE_TESSERACT = "@repo/langchain-text-extractor/tesseract"
}
export declare function importExtractor(path: string): Promise<TextExtractor>;
