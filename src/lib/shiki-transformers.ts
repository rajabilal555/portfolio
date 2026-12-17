import type { ShikiTransformer } from 'shiki';
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from '@shikijs/transformers';

/** Reads ```lang title="file.ts" and exposes it as data-title / data-lang on <pre>. */
const codeMeta: ShikiTransformer = {
  name: 'code-meta',
  pre(node) {
    const raw = this.options.meta?.__raw ?? '';
    const title = /title=(?:"([^"]+)"|'([^']+)')/.exec(raw);
    if (title) node.properties['data-title'] = title[1] ?? title[2];
    node.properties['data-lang'] = this.options.lang;
  },
};

export const shikiTransformers = [
  codeMeta,
  transformerMetaHighlight(),
  transformerNotationHighlight(),
  transformerNotationDiff(),
];
