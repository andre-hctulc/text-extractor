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
export declare function extractText(file: File, registry?: ExtractorRegistry, { logOriginalErrorCause }?: ExtractTextOptions): Promise<string | null>;
