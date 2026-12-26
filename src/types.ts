/**
 * Gozargah Panel — type definitions
 */

export interface Env {
    DB: D1Database;
    /** Optional: with it set, first-time setup only accepts /setup?claim=<value> */
    SETUP_TOKEN?: string;
}

export interface FragmentConfig {
    enabled: boolean;
    packets: string;   // e.g. "1-3"
    delay: number;     // ms, e.g. 25
}

export interface GozargahSettings {
    version: number;
    /** secret panel path segment, e.g. https://worker/PATH/panel */
    securePath: string;
    adminUser: string;

    /* Proxy / connection */
    proxyIps: string[];        // fallback proxy IPs (CF reverse-proxy addresses)
    cleanIps: string[];        // clean Cloudflare IPs for subscription multiplexing
    ports: number[];           // TLS ports handed out in configs
    sniDomains: string[];      // extra SNI options offered in configs

    /* Anti-censorship */
    fragment: FragmentConfig;
    blockQuic: boolean;
    bypassIran: boolean;
    bypassAds: boolean;
    bypassPorn: boolean;
    operatorPreset: OperatorPresetKey;
    ech: boolean;
    nat64Enabled: boolean;
    nat64Prefix: string;

    /* WARP */
    warpEnabled: boolean;
    warpAccount: WarpAccount | null;

    /* Subscription */
    subTitle: string;
    subUpdateInterval: number; // hours
    maxNodesPerSub: number;

    /* Security */
    pwdHash: string;           // pbkdf2 hash of admin password (empty = not set up)
    jwtSecret: string;

    /* Bookkeeping */
    reqCountTotal: number;
    reqCountDay: string;       // UTC yyyy-mm-dd
    reqCountToday: number;
}

export type OperatorPresetKey = 'default' | 'mci' | 'irancell' | 'rightel' | 'irtel' | 'gaming';

export interface WarpAccount {
    privateKey: string;   // base64
    publicKey: string;    // base64 (client key, for reference)
    peerPublicKey: string;// base64 (engage endpoint peer)
    v4: string;           // e.g. 172.16.0.2/32
    v6: string;           // e.g. 2606:4700:110:.../128
    reserved: string;     // base64 client_id (3 bytes) — xray/sing-box "reserved"
    endpoint: string;     // engage.cloudflareclient.com:2408
}

export interface GUser {
    id: number;
    username: string;
    uuid: string;
    trojanHash: string;
    subToken: string;
    active: boolean;
    volumeGb: number;          // 0 = unlimited
    usedBytes: number;
    expiryTime: number;        // absolute epoch ms; 0 = never
    startAfterFirst: boolean;
    firstUsed: number;
    deviceLimit: number;       // 0 = unlimited
    createdAt: number;
    note: string;
}

export interface UserAuthCheck {
    ok: boolean;
    user?: GUser;
    reason?: 'not_found' | 'inactive' | 'quota' | 'expired' | 'devices';
}
