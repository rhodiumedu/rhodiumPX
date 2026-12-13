import { URLMeta } from "@rewriters/url";
import { rhodiumPXContext } from "@/shared";
export declare const htmlRules: {
    [key: string]: "*" | string[] | ((...any: any[]) => string | null);
    fn: (value: string, context: rhodiumPXContext, meta: URLMeta, attrs?: Record<string, string | undefined>) => string | null;
}[];
