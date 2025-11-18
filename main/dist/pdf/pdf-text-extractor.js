import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { LangchainTextExtractor } from "../base/langchain-text-extractor.js";
export class PdfTextExtractor extends LangchainTextExtractor {
    constructor() {
        super("pdf.js");
    }
    canExtract(file) {
        return file.type === "application/pdf" || file.type === "application/x-pdf";
    }
    createLoader(file) {
        return new PDFLoader(file, { splitPages: false });
    }
}
