export function bufferToFile(buff: Buffer, options?: FilePropertyBag & { name?: string }): File {
    return new File([buff as any], options?.name ?? "file", options);
}

export function base64ToFile(base64: string, options?: FilePropertyBag & { name?: string }): File {
    return bufferToFile(Buffer.from(base64, "base64"), options);
}

export function textToFile(text: string, options?: FilePropertyBag & { name?: string }): File {
    return new File([text], options?.name || "file.txt", { ...options, type: options?.type || "text/plain" });
}
