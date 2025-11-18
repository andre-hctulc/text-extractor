import { DefaultExtractor } from "./importer.js";
import type { TextExtractor } from "./text-extractor.js";
export declare class ExtractorRegistry {
    #private;
    constructor(customExtractors?: TextExtractor[], defaults?: DefaultExtractor[] | "all");
    init(): Promise<void>;
    find(name: string): TextExtractor | undefined;
    allocate(file: File): TextExtractor | null;
    add(...extractors: TextExtractor[]): this;
    remove(name: string): void;
    list(): TextExtractor[];
}
