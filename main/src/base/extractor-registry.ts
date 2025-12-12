import { DefaultExtractor, importExtractor } from "./importer.js";
import type { TextExtractor } from "./text-extractor.js";

export class ExtractorRegistry {
    #extractors = new Map<string, TextExtractor>();
    #defaults: DefaultExtractor[];

    constructor(customExtractors: TextExtractor[] = [], defaults: DefaultExtractor[] | "all" = []) {
        if (defaults === "all") {
            this.#defaults = [
                DefaultExtractor.IMAGE_TESSERACT,
                DefaultExtractor.PDF,
                DefaultExtractor.SHEET,
                DefaultExtractor.RAW,
                DefaultExtractor.JSON,
            ];
        } else {
            this.#defaults = defaults;
        }
        customExtractors.forEach((extractor) => {
            this.#extractors.set(extractor.name, extractor);
        });
    }

    #initPromise: Promise<void> | undefined;

    async init(): Promise<void> {
        if (this.#initPromise) {
            return this.#initPromise;
        }
        const init = async () => {
            await this.#importDefaults();
        };
        this.#initPromise = init();
        await this.#initPromise;
    }

    async #importDefaults() {
        for (const path of this.#defaults) {
            const extractor = await importExtractor(path);
            this.#extractors.set(extractor.name, extractor);
        }
    }

    find(name: string): TextExtractor | undefined {
        return this.#extractors.get(name);
    }

    allocate(file: File): TextExtractor | null {
        const extractor = Array.from(this.#extractors.values())
            .sort((a, b) => b.priority - a.priority)
            .find((ft) => ft.canExtract(file));

        return extractor || null;
    }

    add(...extractors: TextExtractor[]): this {
        extractors.forEach((extractor) => this.#extractors.set(extractor.name, extractor));
        return this;
    }

    remove(name: string) {
        this.#extractors.delete(name);
    }

    list(): TextExtractor[] {
        return Array.from(this.#extractors.values());
    }
}
