import { PDFParse } from "pdf-parse";
import { TextExtractor } from "../base/text-extractor.js";
import { DefaultExtractor } from "../base/importer.js";

/**
 * Uses {@link https://www.npmjs.com/package/pdf-parse pdf-parse} to extract text from PDF files.
 */
export class PdfTextExtractor extends TextExtractor {
    constructor() {
        super(DefaultExtractor.PDF);
    }

    canExtract(file: File) {
        return file.type === "application/pdf" || file.type === "application/x-pdf";
    }

    async extractText(file: File): Promise<string> {
        const arrayBuffer = await file.arrayBuffer();
        const parser = new PDFParse({ data: arrayBuffer });
        const data = await parser.getText();
        return data.text;
    }
}
