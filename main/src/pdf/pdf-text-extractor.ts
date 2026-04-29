import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { LangchainTextExtractor } from "../base/langchain-text-extractor.js";
import { DefaultExtractor } from "../base/importer.js";

/**
 * Uses Langchain's {@link PDFLoader} to extract text from PDF files.
 *
 * Requires dependencies `pdf-parse` and `@langchain/community` .
 */
export class PdfTextExtractor extends LangchainTextExtractor {
    constructor() {
        super(DefaultExtractor.PDF);
    }

    canExtract(file: File) {
        return file.type === "application/pdf" || file.type === "application/x-pdf";
    }

    createLoader(file: File) {
        return new PDFLoader(file, { splitPages: false });
    }
}
