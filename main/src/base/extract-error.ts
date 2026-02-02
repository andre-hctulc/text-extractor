type ErrorTag = "extract_error" | "input_error" | "setup_error" | (string & {});

export class ExtractError extends Error {
    readonly tag: ErrorTag;

    constructor(message: string, tag?: ErrorTag, options?: ErrorOptions) {
        super(message, options);
        this.tag = tag || "extract_error";
    }
}
