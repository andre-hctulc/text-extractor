import { DefaultExtractor } from "../base/importer.js";
import { TextExtractor } from "../base/text-extractor.js";
import { read, utils } from "xlsx";

export class SheetTextExtractor extends TextExtractor {
    constructor() {
        super(DefaultExtractor.SHEET);
    }

    override canExtract(file: File): boolean {
        return (
            file.type === "application/vnd.ms-excel" ||
            file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
    }

    override async extractText(file: File): Promise<string> {
        const arrayBuffer = await file.arrayBuffer();
        const wb = read(arrayBuffer, { type: "array" });
        const result = wb.SheetNames.map((sheet) => {
            const csv = utils.sheet_to_csv(wb.Sheets[sheet]);
            return csv;
        });
        return result.join("\n\n");
    }
}
