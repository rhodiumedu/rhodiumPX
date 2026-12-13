import { rhodiumPXHeaders } from "@/shared";
import { BareResponse } from "@mercuryworkshop/proxy-transports";
import { rhodiumPXFetchParsed } from ".";
export declare function normalizeContentType(parsed: rhodiumPXFetchParsed, headers: rhodiumPXHeaders): void;
export declare function isRedirect(response: BareResponse): boolean;
export declare function isDocument(parsed: rhodiumPXFetchParsed): boolean;
export declare function createReferrerString(clientUrl: URL, resource: URL, policy: string | null): string;
