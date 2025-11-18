import { ExtractorRegistry, TextExtractor } from "@repo/langchain-text-extractor";

export class BulkRegistry extends ExtractorRegistry {
    constructor(customExtractors: TextExtractor[] = []) {
        super(customExtractors, "all");
    }
}
