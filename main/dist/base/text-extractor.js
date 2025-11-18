export class TextExtractor {
    name;
    /**
     * The priority of the extractor. Higher priority extractors are chosen first.
     * @default 0
     */
    priority = 0;
    constructor(name) {
        this.name = name;
    }
}
