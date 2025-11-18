export declare abstract class TextExtractor {
    readonly name: string;
    /**
     * The priority of the extractor. Higher priority extractors are chosen first.
     * @default 0
     */
    readonly priority: number;
    constructor(name: string);
    abstract canExtract(file: File): boolean;
    abstract extractText(file: File): string | Promise<string>;
}
