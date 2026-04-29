import { DefaultExtractor, importExtractor } from "./importer.js";
import type { TextExtractor } from "./text-extractor.js";

export interface ExtractorRegistryOptions {
    /**
     * List of extractor names to ignore
     */
    ignore?: string[];
}

export class ExtractorRegistry {
    #extractors = new Map<string, TextExtractor>();
    #defaults: DefaultExtractor[];
    #ignoreSet: Set<string>;

    constructor(
        customExtractors: TextExtractor[] = [],
        defaults: DefaultExtractor[] | "all" = [],
        options?: ExtractorRegistryOptions,
    ) {
        this.#ignoreSet = new Set(options?.ignore || []);

        if (defaults === "all") {
            this.#defaults = [
                DefaultExtractor.TESSERACT,
                DefaultExtractor.PDF,
                DefaultExtractor.SHEET,
                DefaultExtractor.RAW,
                DefaultExtractor.JSON,
            ].filter((def) => !this.#ignoreSet.has(def));
        } else {
            this.#defaults = defaults.filter((def) => !this.#ignoreSet.has(def));
        }
        customExtractors.forEach((extractor) => {
            if (this.#ignoreSet.has(extractor.name)) {
                return;
            }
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
        for (const name of this.#defaults) {
            // TODO adjust path
            const strippedName = name.replace("default_", "");
            const extractor = await importExtractor(`@repo/langchain-text-extractor/${strippedName}`);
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
        extractors.forEach((extractor) => {
            if (this.#ignoreSet.has(extractor.name)) {
                return;
            }
            this.#extractors.set(extractor.name, extractor);
        });
        return this;
    }

    remove(name: string) {
        this.#extractors.delete(name);
    }

    list(): TextExtractor[] {
        return Array.from(this.#extractors.values());
    }
}
