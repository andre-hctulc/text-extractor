import { DefaultExtractor } from "../base/importer.js";
import { TextExtractor } from "../base/text-extractor.js";
import Tesseract from "tesseract.js";

const IMG = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/bmp",
    "image/tiff",
    "image/svg+xml",
];

export class TesseractTextExtractor extends TextExtractor {
    constructor() {
        super(DefaultExtractor.TESSERACT);
    }

    canExtract(file: File): boolean {
        return IMG.includes(file.type) && file.size > 0;
    }

    async extractText(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            // IMPORTANT: 
            // Tesseract.recognize can throw uncatchable errors via process.nextTick()
            // when worker errors occur (e.g., "Error attempting to read image"). These errors
            // bypass normal Promise catch blocks and try-catch statements, causing unhandled
            // exceptions that crash the process. The errorHandler option is essential to
            // intercept these errors before they become uncatchable.
            Tesseract.recognize(file, "eng", {
                errorHandler: (error: any) => {
                    // Handle the error without letting it throw asynchronously
                    if (error?.message?.includes("Error attempting to read image")) {
                        reject(
                            new Error(
                                `Failed to read image file: ${file.name}. The file may be corrupted or not a valid image.`,
                            ),
                        );
                    } else if (error?.message?.includes("Worker")) {
                        reject(
                            new Error(
                                `Tesseract worker error while processing ${file.name}: ${error.message}`,
                            ),
                        );
                    } else {
                        reject(
                            new Error(
                                `Tesseract extraction failed for ${file.name}: ${error?.message || "Unknown error"}`,
                            ),
                        );
                    }
                },
            })
                .then(({ data: { text } }) => {
                    resolve(text);
                })
                .catch((error) => {
                    // This catch is for any other promise rejections
                    reject(
                        new Error(
                            `Tesseract extraction failed for ${file.name}: ${error?.message || "Unknown error"}`,
                        ),
                    );
                });
        });
    }
}
