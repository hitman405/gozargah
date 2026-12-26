/**
 * Gozargah Panel — subscription dispatcher (auto UA detection + formats)
 */

import { Env, GUser } from '../types';
import { getSettings } from '../db';
import { buildNodes, nodesToBase64, nodeToLink, workerHost } from './nodes';
import { buildClashConfig } from './clash';
import { buildSingboxConfig } from './singbox';
import { buildXrayConfig } from './xray';
import { buildWireguardConf } from '../warp';

export type SubFormat = 'auto' | 'base64' | 'clash' | 'singbox' | 'xray' | 'wg';

export function detectFormat(ua: string): Exclude<SubFormat, 'auto'> {
    const u = ua.toLowerCase();
    if (u.includes('clash') || u.includes('mihomo') || u.includes('flclash') || u.includes('karing')) return 'clash';
    if (u.includes('sing-box') || u.includes('singbox') || u.includes('hiddify') || u.includes('husi')) return 'singbox';
    if (u.includes('xray') || u.includes('v2rayn')) return 'xray';
    return 'base64';
}

export async function renderSubscription(
    env: Env,
    user: GUser,
    url: URL,
    format: SubFormat,
): Promise<{ body: string; contentType: string }> {
    const settings = await getSettings(env);
    const host = workerHost(url);
    const effective: Exclude<SubFormat, 'auto'> = format === 'auto' ? detectFormat(url.searchParams.get('ua') ?? '') : format;

    if (effective === 'base64') {
        const b64 = nodesToBase64(buildNodes(user, settings, host));
        return { body: b64, contentType: 'text/plain; charset=utf-8' };
    }
    if (effective === 'clash') {
        return { body: buildClashConfig(user, settings, url), contentType: 'text/yaml; charset=utf-8' };
    }
    if (effective === 'singbox') {
        return { body: JSON.stringify(buildSingboxConfig(user, settings, url), null, 2), contentType: 'application/json; charset=utf-8' };
    }
    if (effective === 'xray') {
        return { body: JSON.stringify(buildXrayConfig(user, settings, url), null, 2), contentType: 'application/json; charset=utf-8' };
    }
    // wg — raw WireGuard/WARP config
    if (settings.warpAccount) {
        return { body: buildWireguardConf(settings.warpAccount, `${settings.subTitle}-${user.username}`), contentType: 'text/plain; charset=utf-8' };
    }
    return { body: nodesToBase64(buildNodes(user, settings, host)), contentType: 'text/plain; charset=utf-8' };
}

export { nodeToLink };
