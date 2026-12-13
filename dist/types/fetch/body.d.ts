import { BareResponse } from "@mercuryworkshop/proxy-transports";
import { BodyType, rhodiumPXFetchHandler, rhodiumPXFetchParsed, rhodiumPXFetchRequest } from ".";
export declare function rewriteBody(handler: rhodiumPXFetchHandler, request: rhodiumPXFetchRequest, parsed: rhodiumPXFetchParsed, response: BareResponse): Promise<BodyType>;
