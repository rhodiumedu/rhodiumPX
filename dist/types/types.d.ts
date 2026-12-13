/**
 * Version information for the current rhodiumPX build.
 * Contains both the semantic version string and the git commit hash for build identification.
 */
export interface rhodiumPXVersionInfo {
    /** The semantic version */
    version: string;
    /** The git commit hash that this build was created from */
    build: string;
    /** The date of the build */
    date: string;
}
/**
 * rhodiumPX Feature Flags, configured at build time
 */
export type rhodiumPXFlags = {
    syncxhr: boolean;
    disableComputedWrap: boolean;
    rewriterLogs: boolean;
    captureErrors: boolean;
    cleanErrors: boolean;
    scramitize: boolean;
    sourcemaps: boolean;
    destructureRewrites: boolean;
    allowInvalidJs: boolean;
    allowFailedIntercepts: boolean;
    debugTrampolines: boolean;
    debugSourceURL: boolean;
    encapsulateWorkers: boolean;
};
export interface rhodiumPXConfig {
    globals: {
        wrapfn: string;
        wrappropertybase: string;
        wrappropertyfn: string;
        cleanrestfn: string;
        importfn: string;
        rewritefn: string;
        metafn: string;
        wrappostmessagefn: string;
        pushsourcemapfn: string;
        trysetfn: string;
        templocid: string;
        tempunusedid: string;
    };
    maskedfiles: string[];
    flags: rhodiumPXFlags;
    siteFlags: Record<string, Partial<rhodiumPXFlags>>;
}
/**
 * The config for rhodiumPX initialization.
 */
export interface rhodiumPXInitConfig extends Omit<rhodiumPXConfig, "codec" | "flags"> {
    flags: Partial<rhodiumPXFlags>;
    codec: {
        encode: (url: string) => string;
        decode: (url: string) => string;
    };
}
declare global {
    interface Window {
        WASM: string;
        REAL_WASM: Uint8Array;
    }
    interface HTMLDocument {
    }
}
export type AnyFunction = Function;
