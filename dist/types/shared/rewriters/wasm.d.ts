import { Rewriter } from "../../../rewriter/wasm/out/wasm.js";
import type { JsRewriterOutput } from "../../../rewriter/wasm/out/wasm.js";
import { rhodiumPXContext } from "@/shared";
export type { JsRewriterOutput, Rewriter };
import { URLMeta } from "@rewriters/url";
export declare function setWasm(u8: Uint8Array | ArrayBuffer): void;
export declare function getRewriter(context: rhodiumPXContext, meta: URLMeta): [Rewriter, () => void];
