import { URLMeta } from "@rewriters/url";
import { rhodiumPXContext } from "@/shared";
export declare function rewriteCss(css: string, context: rhodiumPXContext, meta: URLMeta): string;
export declare function unrewriteCss(css: string, context: rhodiumPXContext): string;
