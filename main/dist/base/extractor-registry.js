import { DefaultExtractor, importExtractor } from "./importer.js";
export class ExtractorRegistry {
    #extractors = new Map();
    #defaults;
    constructor(customExtractors = [], defaults = []) {
        if (defaults === "all") {
            this.#defaults = [
                DefaultExtractor.IMAGE_TESSERACT,
                DefaultExtractor.PDF,
                DefaultExtractor.SHEET,
                DefaultExtractor.RAW,
                DefaultExtractor.JSON,
            ];
        }
        else {
            this.#defaults = defaults;
        }
        customExtractors.forEach((extractor) => {
            this.#extractors.set(extractor.name, extractor);
        });
    }
    #inited = false;
    async init() {
        if (this.#inited)
            return;
        this.#inited = true;
        await this.#importDefaults();
    }
    async #importDefaults() {
        for (const path of this.#defaults) {
            const extractor = await importExtractor(path);
            this.#extractors.set(extractor.name, extractor);
        }
    }
    find(name) {
        return this.#extractors.get(name);
    }
    allocate(file) {
        const extractor = Array.from(this.#extractors.values())
            .sort((a, b) => b.priority - a.priority)
            .find((ft) => ft.canExtract(file));
        return extractor || null;
    }
    add(...extractors) {
        extractors.forEach((extractor) => this.#extractors.set(extractor.name, extractor));
        return this;
    }
    remove(name) {
        this.#extractors.delete(name);
    }
    list() {
        return Array.from(this.#extractors.values());
    }
}
