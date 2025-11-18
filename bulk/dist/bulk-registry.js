import { ExtractorRegistry, TextExtractor } from "@repo/langchain-text-extractor";
export class BulkRegistry extends ExtractorRegistry {
    constructor(customExtractors = []) {
        super(customExtractors, "all");
    }
}
