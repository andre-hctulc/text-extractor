import type { Document } from "langchain";
import { TextExtractor } from "./text-extractor.js";
interface DocumentLoader {
    load(): Promise<Document[]>;
}
export declare abstract class LangchainTextExtractor extends TextExtractor {
    abstract createLoader(file: File): DocumentLoader;
    extractText(file: File): Promise<string>;
}
export {};
