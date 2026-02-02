export class ExtractError extends Error {
    readonly tag: string;
    constructor(message: string, tag?: string, options?: ErrorOptions) {
        super(message, options);
        this.tag = tag || "extract_error";
    }
}
