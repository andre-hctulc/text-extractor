export function bufferToFile(buff, options) {
    return new File([buff], options?.name ?? "file", options);
}
export function base64ToFile(base64, options) {
    return bufferToFile(Buffer.from(base64, "base64"), options);
}
export function textToFile(text, options) {
    return new File([text], options?.name || "file.txt", { ...options, type: options?.type || "text/plain" });
}
