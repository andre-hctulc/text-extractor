import { BROWSER_ENV } from "./system.js";

export function bufferToFile(buff: Buffer, options?: FilePropertyBag & { name?: string }): File {
    // Use Uint8Array for better type compatibility
    return new File([new Uint8Array(buff)], options?.name ?? "file", options);
}

export function base64ToFile(base64: string, options?: FilePropertyBag & { name?: string }): File {
    try {
        let bytes: Uint8Array<ArrayBuffer>;

        if (BROWSER_ENV) {
            const binaryString = atob(base64);
            bytes = Uint8Array.from(binaryString, (char) => char.charCodeAt(0));
        } else {
            const buffer = Buffer.from(base64, "base64");
            bytes = new Uint8Array(buffer);
        }

        return new File([bytes], options?.name ?? "file", options);
    } catch (error) {
        throw new Error(`Invalid base64 string: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
}

export function textToFile(text: string, options?: FilePropertyBag & { name?: string }): File {
    return new File([text], options?.name || "file.txt", {
        ...options,
        type: options?.type || "text/plain",
    });
}
