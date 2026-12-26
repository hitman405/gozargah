/**
 * Gozargah Panel — Xray JSON config builder
 */

import { GUser, GozargahSettings } from '../types';
import { buildNodes, workerHost } from './nodes';
import { warpReservedBytes } from '../warp';

interface XrayRoutingRule {
    type: string;
    outboundTag: string;
    domain?: string[];
    ip?: string[];
    port?: string;
    network?: string;
    inboundTag?: string[];
}

export function buildXrayConfig(user: GUser, settings: GozargahSettings, url: URL): object {
    const nodes = buildNodes(user, settings, workerHost(url));

    const outbounds: any[] = [];
    const routingRules: XrayRoutingRule[] = [];

    // Fragment outbound (anti-DPI) — first outbound, others detour through it
    if (settings.fragment.enabled) {
        outbounds.push({
            tag: 'fragment',
            protocol: 'freedom',
            settings: { domainStrategy: 'AsIs', fragment: { packets: settings.fragment.packets, length: '10-20', interval: String(settings.fragment.delay) } },
            mux: { enabled: false },
        });
    }

    for (const n of nodes) {
        const tag = `gz-${n.name}`;
        const stream: any = {
            network: 'ws',
            security: 'tls',
            tlsSettings: {
                serverName: n.sni,
                allowInsecure: false,
                fingerprint: 'chrome',
                ...(n.ech ? { echConfig: { enabled: true } } : {}),
            },
            wsSettings: { path: n.path, headers: { Host: n.host } },
        };
        const sockopt: any = {};
        if (settings.fragment.enabled) sockopt.dialerProxy = 'fragment';
        if (Object.keys(sockopt).length) stream.sockopt = sockopt;

        outbounds.push(n.proto === 'vless'
            ? {
                tag, protocol: 'vless',
                settings: { vnext: [{ address: n.address, port: n.port, users: [{ id: n.id, encryption: 'none', level: 8 }] }] },
                stream,
                mux: { enabled: false, concurrency: -1 },
            }
            : {
                tag, protocol: 'trojan',
                settings: { servers: [{ address: n.address, port: n.port, password: n.id, level: 8 }] },
                stream,
            });
    }

    // WARP outbound (WireGuard) for unlock/UDP use cases
    if (settings.warpEnabled && settings.warpAccount) {
        const a = settings.warpAccount;
        outbounds.push({
            tag: 'warp',
            protocol: 'wireguard',
            settings: {
                secretKey: a.privateKey,
                address: [a.v4.split('/')[0], a.v6.split('/')[0]],
                peers: [{
                    publicKey: a.peerPublicKey,
                    allowedIPs: ['0.0.0.0/0', '::/0'],
                    endpoint: a.endpoint,
                    reserved: warpReservedBytes(a),
                }],
                mtu: 1280,
            },
        });
    }

    // Routing rules (ordered: blocks → bypasses → catch-all)
    if (settings.blockQuic) {
        routingRules.push({ type: 'field', outboundTag: 'block', network: 'udp', port: '443' });
    }
    if (settings.bypassAds) {
        routingRules.push({ type: 'field', outboundTag: 'block', domain: ['geosite:category-ads-all'] });
    }
    if (settings.bypassPorn) {
        routingRules.push({ type: 'field', outboundTag: 'block', domain: ['geosite:category-porn'] });
    }
    if (settings.bypassIran) {
        routingRules.push({ type: 'field', outboundTag: 'direct', domain: ['geosite:ir', 'geosite:category-ir'] });
        routingRules.push({ type: 'field', outboundTag: 'direct', ip: ['geoip:ir', 'geoip:private'] });
    }

    const firstProxyTag = outbounds.find(o => o.tag?.startsWith('gz-'))?.tag ?? 'direct';
    const proxyChain = settings.fragment.enabled ? ['fragment'] : [];

    return {
        log: { loglevel: 'warning' },
        dns: {
            servers: ['1.1.1.1', 'https://dns.google/dns-query'],
            queryStrategy: 'UseIPv4',
        },
        inbounds: [
            { tag: 'socks', listen: '127.0.0.1', port: 10808, protocol: 'socks', settings: { udp: true }, sniffing: { enabled: true, destOverride: ['http', 'tls', 'quic'] } },
            { tag: 'http', listen: '127.0.0.1', port: 10809, protocol: 'http', settings: {}, sniffing: { enabled: true, destOverride: ['http', 'tls', 'quic'] } },
        ],
        outbounds,
        routing: {
            domainStrategy: 'IPIfNonMatch',
            rules: [
                ...routingRules,
                { type: 'field', inboundTag: ['socks', 'http'], outboundTag: firstProxyTag },
            ],
        },
        // proxy chain note: fragment detour is declared per-outbound sockopt
        ...((proxyChain.length) ? {} : {}),
    };
}
