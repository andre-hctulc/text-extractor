# text-extractor-bulk

A bulk version of `text-extractor` that **uses all default extractors** without any setup.

## Example

```ts
import { extractText } from "text-extractor";
import { BulkExtractorRegistry } from "text-extractor-bulk";
import { loadFile } from "./file-loader";

const file = await loadFile();

const registry = new BulkExtractorRegistry([
    /* ...customExtractors */
]);
const text = await extractText(file, registry);
```
