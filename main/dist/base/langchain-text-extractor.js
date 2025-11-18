import { TextExtractor } from "./text-extractor.js";
export class LangchainTextExtractor extends TextExtractor {
    async extractText(file) {
        const documents = await this.createLoader(file).load();
        return documents.map((doc) => doc.pageContent).join("\n\n");
    }
}
