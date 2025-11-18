import type { Document } from "langchain";
import { TextExtractor } from "./text-extractor.js";

export interface DocumentLoader {
    load(): Promise<Document[]>;
}

export abstract class LangchainTextExtractor extends TextExtractor {
    abstract createLoader(file: File): DocumentLoader;

    override async extractText(file: File): Promise<string> {
        const documents = await this.createLoader(file).load();
        return documents.map((doc: Document) => doc.pageContent).join("\n\n");
    }
}