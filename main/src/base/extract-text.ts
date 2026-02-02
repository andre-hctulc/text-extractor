import { ExtractError } from "./extract-error.js";
import { ExtractorRegistry } from "./extractor-registry.js";

export interface ExtractTextOptions {
    /**
     * Log the original error cause when extraction fails.
     */
    logOriginalErrorCause?: boolean;
}

/**
 *
 * @param file The file from which to extract text.
 * @param registry Optional ExtractorRegistry instance to use for extraction. If not provided, a new instance will be created.
 *
 * @returns The extracted text as a string, or null if extraction fails or no suitable extractor is found.
 */
export async function extractText(
    file: File,
    registry?: ExtractorRegistry,
    { logOriginalErrorCause }: ExtractTextOptions = {},
): Promise<string | null> {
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
    } catch (error) {
        if (logOriginalErrorCause) {
            console.error(
                `Error during text extraction:\n${
                    error instanceof Error ? error.stack || error.message : String(error)
                }`,
            );
        }
        if (error instanceof ExtractError) {
            throw error;
        }
        throw new ExtractError("Error during text extraction", "extract_error", { cause: error });
    }
}
