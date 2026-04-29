import {
    ExtractorRegistry,
    TextExtractor,
    type ExtractorRegistryOptions,
} from "@repo/langchain-text-extractor";

export class BulkRegistry extends ExtractorRegistry {
    constructor(customExtractors: TextExtractor[] = [], options?: ExtractorRegistryOptions) {
        super(customExtractors, "all", options);
    }
}
