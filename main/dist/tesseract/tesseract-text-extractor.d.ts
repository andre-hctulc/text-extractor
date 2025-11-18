import { TextExtractor } from "../base/text-extractor.js";
export declare class TesseractTextExtractor extends TextExtractor {
    constructor();
    canExtract(file: File): boolean;
    extractText(file: File): Promise<string>;
}
