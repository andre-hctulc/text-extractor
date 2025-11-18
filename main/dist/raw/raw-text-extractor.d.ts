import { TextExtractor } from "../base/text-extractor.js";
export declare class RawTextExtractor extends TextExtractor {
    constructor();
    readonly priority = 10;
    canExtract(file: File): boolean;
    extractText(file: File): Promise<string>;
}
