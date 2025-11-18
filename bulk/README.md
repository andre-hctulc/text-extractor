# langchain-text-extractor-bulk

A bulk version of `langchain-text-extractor` that **uses all default extractors** without any setup.

## Why use this?

**Problem:**

When using the base package, default extractor dependencies must be added manually, even when explicitly mentioned in the extractor registry.

**Solution:**

This package provides a ready to use extractor registry that registers all default extractors and also includes them as dependencies.

## Example

```ts
import { extractText } from "langchain-text-extractor";
import { BulkExtractorRegistry } from "langchain-text-extractor-bulk";
import { loadFile } from "./file-loader";

const file = await loadFile();

const registry = new BulkExtractorRegistry([
    /* ...customExtractors */
]);
const text = await extractText(file, registry);
```
