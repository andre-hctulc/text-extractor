import { ExtractError } from "./extract-error.js";
import { TextExtractor } from "./text-extractor.js";

export enum DefaultExtractor {
    JSON = "@repo/langchain-text-extractor/json",
    PDF = "@repo/langchain-text-extractor/pdf",
    RAW = "@repo/langchain-text-extractor/raw",
    SHEET = "@repo/langchain-text-extractor/sheet",
    IMAGE_TESSERACT = "@repo/langchain-text-extractor/tesseract",
}

export async function importExtractor(path: string): Promise<TextExtractor> {
    const module = await import(path);
    const ExtractorClass = module.default || module.extractor || module[Object.keys(module)[0]];

    if (typeof ExtractorClass !== "function") {
        throw new ExtractError(`No valid extractor class found in module: ${path}`, "setup_error");
    }

    let instance: unknown;

    try {
        instance = new ExtractorClass() as TextExtractor;
    } catch (error) {
        throw new ExtractError(`Failed to instantiate extractor from ${path}`, "setup_error", {
            cause: error,
        });
    }

    if (!(instance instanceof TextExtractor)) {
        throw new ExtractError(`Extractor from ${path} is not an instance of TextExtractor`, "setup_error");
    }

    return instance;
}
