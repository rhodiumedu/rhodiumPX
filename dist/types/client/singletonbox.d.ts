import { IncrementalHtmlRewriter } from "@/shared";
import { rhodiumPXClient } from "./client";
import { SourceMaps } from "./shared/sourcemaps";
export declare class SingletonBox {
    ownerclient: rhodiumPXClient;
    clients: rhodiumPXClient[];
    globals: Map<Self, rhodiumPXClient>;
    documents: Map<Document, rhodiumPXClient>;
    histories: Map<History, rhodiumPXClient>;
    locations: Map<Location, rhodiumPXClient>;
    writeRewriters: WeakMap<Document, IncrementalHtmlRewriter>;
    unproxy: Map<any, any>;
    ctors: Record<string, Function[]>;
    sourcemaps: SourceMaps;
    constructor(ownerclient: rhodiumPXClient);
    registerClient(client: rhodiumPXClient, global: Self): void;
    instanceof(obj: any, name: string): boolean;
}
