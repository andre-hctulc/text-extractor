import { ExtractError } from "./extract-error.js";
import { ExtractorRegistry } from "./extractor-registry.js";
/**
 *
 * @param file The file from which to extract text.
 * @param registry Optional ExtractorRegistry instance to use for extraction. If not provided, a new instance will be created.
 *
 * @returns The extracted text as a string, or null if extraction fails or no suitable extractor is found.
 */
export async function extractText(file, registry, { logOriginalErrorCause } = {}) {
    if (!registry) {
        registry = new ExtractorRegistry([], "all");
    }
    await registry.init();
    const extractor = registry.allocate(file);
    if (!extractor) {
        return null;
    }
    try {
        return await extractor.extractText(file);
    }
    catch (error) {
        if (logOriginalErrorCause) {
            console.error("Error during text extraction:");
            console.error(error);
        }
        throw new ExtractError("Error during text extraction", { cause: error });
    }
}
