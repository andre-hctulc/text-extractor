import { TextExtractor } from "../base/text-extractor.js";
import { read, utils } from "xlsx";
export class SheetTextExtractor extends TextExtractor {
    constructor() {
        super("sheet");
    }
    canExtract(file) {
        return (file.type === "application/vnd.ms-excel" ||
            file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    }
    async extractText(file) {
        const buff = Buffer.from(await file.arrayBuffer());
        const wb = read(buff, { type: "buffer" });
        const result = wb.SheetNames.map((sheet) => {
            const csv = utils.sheet_to_csv(wb.Sheets[sheet]);
            return csv;
        });
        return result.join("\n\n");
    }
}
