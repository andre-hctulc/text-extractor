import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { LangchainTextExtractor } from "../base/langchain-text-extractor.js";
export declare class PdfTextExtractor extends LangchainTextExtractor {
    constructor();
    canExtract(file: File): boolean;
    createLoader(file: File): PDFLoader;
}
