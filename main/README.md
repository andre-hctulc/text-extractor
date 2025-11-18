# langchain-text-extractor

Extract text from any file using [LangChain](https://www.langchain.com) document loaders or _custom_ text extractors.

## Usage

### Basic usage

```ts
import { extractText, ExtractorRegistry, DefaultExtractor } from "langchain-text-extractor";
import { loadFile, myExtractor } from "./my-setup";

// load a file
// Must be a `File` object. Use `*ToFile` utility functions to transform objects to files.
const file = await loadFile();
let text: string;

// By default all default extractors are used
// **Dependencies for default extractors must be added manually**
text = await extractText(file);

// Use only some default extractors
// **Possible default extractor dependencies must be added manually**
const partialDefaultRegistry = new ExtractorRegistry([], [DefaultExtractor.RAW, DefaultExtractor.PDF]);
text = await extractText(file, partialDefaultRegistry);

// Use only custom extractors
const customRegistry = new ExtractorRegistry([myExtractor]);
text = await extractText(file, customRegistry);

// Mix
// **Possible default extractor dependencies must be added manually**
const mixedRegistry = new ExtractorRegistry([myExtractor], [DefaultExtractor.SHEET]);
text = await extractText(file, mixedRegistry);
```

### Custom Extractors

```ts
import { TextExtractor } from "../base/text-extractor.js";

export class SimpleTextExtractor extends TextExtractor {
    constructor() {
        super("simple");
    }

    // default is 0
    override readonly priority = 10;

    override canExtract(file: File) {
        return file.type === "text/plain";
    }

    override async extractText(file: File): Promise<string> {
        return file.text();
    }
}

// Use the extractor
const simpleRegistry = new ExtractorRegistry([new SimpleTextExtractor()]);
const text = await extractText(file, simpleRegistry);
```

### Custom LangChain Extractors

```ts
import { LangchainTextExtractor, DocumentLoader } from "../base/text-extractor.js";
import { MyLoader } from "./my-loader";

export class LangchainExampleTextExtractor extends LangchainTextExtractor {
    constructor() {
        super("langchain-example");
    }

    override canExtract(file: File) {
        return MyLoader.test(file.name);
    }

    override async createLoader(): DocumentLoader {
        return new MyLoader();
    }
}

// Use the extractor
const myRegistry = new ExtractorRegistry([new LangchainExampleTextExtractor()]);
const text = await extractText(file, myRegistry);
```
