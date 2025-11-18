import { ExtractorRegistry, TextExtractor } from "@repo/langchain-text-extractor";
export declare class BulkRegistry extends ExtractorRegistry {
    constructor(customExtractors?: TextExtractor[]);
}
