/**
 * Gozargah Panel — sing-box JSON config builder
 */

import { GUser, GozargahSettings } from '../types';
import { buildNodes, workerHost } from './nodes';
import { warpReservedBytes } from '../warp';

export function buildSingboxConfig(user: GUser, settings: GozargahSettings, url: URL): object {
    const nodes = buildNodes(user, settings, workerHost(url));

    const outbounds: any[] = nodes.map(n => {
        const tls: any = {
            enabled: true,
            server_name: n.sni,
            insecure: false,
            utls: { enabled: true, fingerprint: 'chrome' },
        };
        if (n.ech) tls.ech = { enabled: true };
        return n.proto === 'vless'
            ? {
                tag: n.name, type: 'vless', server: n.address, server_port: n.port,
                uuid: n.id, tls, transport: { type: 'ws', path: n.path, headers: { Host: n.host } },
            }
            : {
                tag: n.name, type: 'trojan', server: n.address, server_port: n.port,
                password: n.id, tls, transport: { type: 'ws', path: n.path, headers: { Host: n.host } },
            };
    });

    if (settings.warpEnabled && settings.warpAccount) {
        const a = settings.warpAccount;
        outbounds.push({
            tag: 'Gozargah-WARP', type: 'wireguard',
            local_address: [a.v4, a.v6],
            private_key: a.privateKey,
            mtu: 1280,
            peers: [{
                address: a.endpoint.split(':')[0],
                server_port: Number(a.endpoint.split(':')[1] ?? 2408),
                public_key: a.peerPublicKey,
                allowed_ips: ['0.0.0.0/0', '::/0'],
                reserved: warpReservedBytes(a),
            }],
        });
    }

    const rules: any[] = [];
    if (settings.bypassAds) {
        rules.push({ outbound: 'block', rule_set: ['gozargah-ads'] });
    }
    if (settings.bypassPorn) {
        rules.push({ outbound: 'block', rule_set: ['gozargah-porn'] });
    }
    if (settings.bypassIran) {
        rules.push({ outbound: 'direct', rule_set: ['gozargah-ir-domain', 'gozargah-ir-ip'] });
        rules.push({ outbound: 'direct', ip_is_private: true });
    }
    if (settings.blockQuic) {
        rules.push({ outbound: 'block', network: 'udp', port: 443 });
    }

    const firstTag = nodes[0]?.name ?? 'direct';

    return {
        log: { level: 'warn' },
        dns: {
            servers: [
                { tag: 'remote', address: 'tcp://1.1.1.1' },
                { tag: 'local', address: 'local' },
            ],
            strategy: 'ipv4_only',
        },
        inbounds: [
            {
                tag: 'mixed-in', type: 'mixed', listen: '127.0.0.1', listen_port: 2080,
                sniff: true, sniff_override_destination: false,
            },
        ],
        outbounds: [
            { tag: 'Gozargah-Auto', type: 'urltest', outbounds: nodes.map(n => n.name), url: 'https://www.gstatic.com/generate_204', interval: '5m', tolerance: 50 },
            { tag: 'Gozargah-Manual', type: 'selector', outbounds: ['Gozargah-Auto', ...nodes.map(n => n.name)] },
            ...outbounds,
            { tag: 'direct', type: 'direct' },
            { tag: 'block', type: 'block' },
        ],
        route: {
            auto_detect_interface: true,
            final: 'Gozargah-Auto',
            rules,
            rule_set: [
                { tag: 'gozargah-ads', type: 'remote', format: 'binary', url: 'https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite/category-ads-all.srs', download_detour: firstTag },
                { tag: 'gozargah-porn', type: 'remote', format: 'binary', url: 'https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite/category-porn.srs', download_detour: firstTag },
                { tag: 'gozargah-ir-domain', type: 'remote', format: 'binary', url: 'https://raw.githubusercontent.com/chocolate4u/Iran-sing-box-rules/rule-set/geosite/ir.srs', download_detour: firstTag },
                { tag: 'gozargah-ir-ip', type: 'remote', format: 'binary', url: 'https://raw.githubusercontent.com/chocolate4u/Iran-sing-box-rules/rule-set/geoip/ir.srs', download_detour: firstTag },
            ],
        },
    };
}
