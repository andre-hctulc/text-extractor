import { ExtractError } from "./extract-error.js";
import { TextExtractor } from "./text-extractor.js";
export var DefaultExtractor;
(function (DefaultExtractor) {
    DefaultExtractor["JSON"] = "@repo/langchain-text-extractor/json";
    DefaultExtractor["PDF"] = "@repo/langchain-text-extractor/pdf";
    DefaultExtractor["RAW"] = "@repo/langchain-text-extractor/raw";
    DefaultExtractor["SHEET"] = "@repo/langchain-text-extractor/xlsx";
    DefaultExtractor["IMAGE_TESSERACT"] = "@repo/langchain-text-extractor/tesseract";
})(DefaultExtractor || (DefaultExtractor = {}));
export async function importExtractor(path) {
    const module = await import(path);
    const ExtractorClass = module.default || module.extractor || module[Object.keys(module)[0]];
    if (typeof ExtractorClass !== "function") {
        throw new ExtractError(`No valid extractor class found in module: ${path}`);
    }
    let instance;
    try {
        instance = new ExtractorClass();
    }
    catch (error) {
        throw new ExtractError(`Failed to instantiate extractor from ${path}`, { cause: error });
    }
    if (!(instance instanceof TextExtractor)) {
        throw new ExtractError(`Extractor from ${path} is not an instance of TextExtractor`);
    }
    return instance;
}
