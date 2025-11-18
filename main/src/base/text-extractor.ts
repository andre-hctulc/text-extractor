export abstract class TextExtractor {
    /**
     * The priority of the extractor. Higher priority extractors are chosen first.
     * @default 0
     */
    readonly priority: number = 0;

    constructor(readonly name: string) {}

    abstract canExtract(file: File): boolean;
    abstract extractText(file: File): string | Promise<string>;
}
