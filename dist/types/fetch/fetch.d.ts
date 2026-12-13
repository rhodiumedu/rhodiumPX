import { BareResponse } from "@mercuryworkshop/proxy-transports";
import { rhodiumPXFetchHandler, rhodiumPXFetchParsed, rhodiumPXFetchRequest, rhodiumPXFetchResponse } from ".";
import { rhodiumPXHeaders } from "@/shared";
export declare function doHandleFetch(handler: rhodiumPXFetchHandler, request: rhodiumPXFetchRequest): Promise<rhodiumPXFetchResponse>;
export declare function doNetworkFetch(handler: rhodiumPXFetchHandler, request: rhodiumPXFetchRequest, parsed: rhodiumPXFetchParsed, newheaders: rhodiumPXHeaders): Promise<BareResponse>;
/** Simplified registrable-domain check used for cross-site redirect detection. */
export declare function registrableDomainForRedirect(hostname: string): string;
