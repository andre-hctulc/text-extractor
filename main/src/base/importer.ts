import { ExtractError } from "./extract-error.js";
import { TextExtractor } from "./text-extractor.js";

export enum DefaultExtractor {
    JSON = "default_json",
    PDF = "default_pdf",
    RAW = "default_raw",
    SHEET = "default_sheet",
    TESSERACT = "default_tesseract",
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
