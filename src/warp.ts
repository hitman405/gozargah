/**
 * Gozargah Panel — Cloudflare WARP account registration & config generation
 *
 * Registers a WireGuard keypair with the WARP client API and caches the
 * resulting account in settings. The Worker itself never tunnels UDP —
 * WARP configs are handed to clients directly (WireGuard) or embedded as
 * wireguard outbounds in Xray / sing-box configs.
 */

import { GozargahSettings, WarpAccount } from './types';
import { generateWireguardKeyPair } from './crypto/x25519';
import { b64decode } from './utils';

const WARP_API = 'https://api.cloudflareclient.com/v0a4005/reg';
const WARP_ENDPOINT = 'engage.cloudflareclient.com:2408';

export async function registerWarpAccount(): Promise<WarpAccount> {
    const { privateKey, publicKey } = generateWireguardKeyPair();

    const resp = await fetch(WARP_API, {
        method: 'POST',
        headers: {
            'User-Agent': 'insomnia/13.0.2',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            install_id: '',
            fcm_token: '',
            tos: new Date().toISOString(),
            type: 'Android',
            model: 'PC',
            locale: 'en_US',
            warp_enabled: true,
            key: publicKey,
        }),
    });

    if (!resp.ok) {
        throw new Error(`WARP API ${resp.status}`);
    }
    const data: any = await resp.json();

    return {
        privateKey,
        publicKey,
        peerPublicKey: data.config.peers[0].public_key,
        v4: `${data.config.interface.addresses.v4}/32`,
        v6: `${data.config.interface.addresses.v6}/128`,
        reserved: data.config.client_id,
        endpoint: WARP_ENDPOINT,
    };
}

export async function getOrRegisterWarp(settings: GozargahSettings): Promise<WarpAccount | null> {
    if (settings.warpAccount) return settings.warpAccount;
    try {
        settings.warpAccount = await registerWarpAccount();
        return settings.warpAccount;
    } catch {
        return null;
    }
}

/** Classic WireGuard .conf for direct WARP use (WireGuard/Amnezia clients). */
export function buildWireguardConf(account: WarpAccount, name = 'Gozargah WARP'): string {
    return [
        `[Interface]`,
        `PrivateKey = ${account.privateKey}`,
        `Address = ${account.v4}, ${account.v6}`,
        `DNS = 1.1.1.1, 1.0.0.1`,
        `MTU = 1280`,
        ``,
        `[Peer]`,
        `PublicKey = ${account.peerPublicKey}`,
        `AllowedIPs = 0.0.0.0/0, ::/0`,
        `Endpoint = ${account.endpoint}`,
    ].join('\n') + `\n# ${name}`;
}

/** Reserved bytes (client_id) for xray/sing-box wireguard outbounds. */
export function warpReservedBytes(account: WarpAccount): number[] {
    try {
        const bytes = b64decode(account.reserved);
        return [...bytes.slice(0, 3)];
    } catch {
        return [0, 0, 0];
    }
}
