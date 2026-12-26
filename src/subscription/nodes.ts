/**
 * Gozargah Panel — node list construction & share-link encoding
 */

import { GUser, GozargahSettings } from '../types';
import { OPERATOR_PRESETS } from '../defaults';

export interface ProxyNode {
    proto: 'vless' | 'trojan';
    address: string;    // what the client dials (clean IP / worker host)
    port: number;
    host: string;       // WS Host header / SNI (worker domain)
    path: string;       // WS path
    id: string;         // vless uuid or trojan hash
    sni: string;
    name: string;
    ech: boolean;
    nat64?: boolean;
}

export function workerHost(url: URL): string {
    return url.hostname;
}

export function effectivePorts(settings: GozargahSettings): number[] {
    const preset = OPERATOR_PRESETS[settings.operatorPreset] ?? OPERATOR_PRESETS.default;
    // operator presets narrow the port spread to what works best on that ISP
    const presetPorts = settings.operatorPreset === 'default' ? settings.ports : preset.ports;
    return (presetPorts.length ? presetPorts : [443]).slice(0, 6);
}

export function sniFor(settings: GozargahSettings, host: string): string {
    return settings.sniDomains[0] ?? host;
}

/**
 * Builds the user's node list: worker-domain nodes across TLS ports plus
 * clean-IP multiplexed nodes (address = clean IP, SNI/Host = worker domain).
 */
export function buildNodes(user: GUser, settings: GozargahSettings, host: string): ProxyNode[] {
    const nodes: ProxyNode[] = [];
    const ports = effectivePorts(settings);
    const sni = sniFor(settings, host);
    const cap = Math.max(1, settings.maxNodesPerSub);
    const label = `${settings.subTitle}-${user.username}`;

    const addPair = (address: string, port: number, tag: string) => {
        if (nodes.length >= cap) return;
        const name = `${label}|${tag}`;
        nodes.push({
            proto: 'vless', address, port, host, path: `/vl/${user.uuid}`,
            id: user.uuid, sni, name, ech: settings.ech,
        });
        if (nodes.length < cap) {
            nodes.push({
                proto: 'trojan', address, port, host, path: `/tr/${user.trojanHash}`,
                id: user.trojanHash, sni, name: name + '-T', ech: settings.ech,
            });
        }
    };

    // 1) direct worker-domain nodes (first two ports keep the sub lean)
    for (const port of ports.slice(0, 2)) addPair(host, port, 'main');

    // 2) clean-IP multiplexing
    for (const ip of settings.cleanIps.slice(0, Math.max(1, Math.floor((cap - nodes.length) / 4)))) {
        for (const port of ports.slice(0, 2)) addPair(ip, port, ip.replace(/[:.]/g, '-'));
        // NAT64-mapped IPv6 variant of the clean IPv4
        if (settings.nat64Enabled && /^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
            const nat64Addr = nat64FromIPv4(settings.nat64Prefix, ip);
            if (nat64Addr) addPair(nat64Addr, ports[0], 'nat64');
        }
    }

    return nodes;
}

export function nat64FromIPv4(prefix: string, ipv4: string): string | null {
    const m = prefix.match(/^([0-9a-f:]+)[0-9a-f]*$/i);
    if (!m) return null;
    const hexGroups = ipv4.split('.').map(o => Number(o).toString(16).padStart(2, '0'));
    const tail = `${hexGroups[0]}${hexGroups[1]}:${hexGroups[2]}${hexGroups[3]}`;
    return `${prefix}${tail}`;
}

/* ---------------- Share links ---------------- */

export function nodeToLink(node: ProxyNode): string {
    const params = new URLSearchParams({
        security: 'tls',
        sni: node.sni,
        fp: 'chrome',
        type: 'ws',
        host: node.host,
        path: node.path,
    });
    if (node.ech) params.set('ech', 'enabled');
    const name = encodeURIComponent(node.name);
    if (node.proto === 'vless') {
        return `vless://${node.id}@${node.address}:${node.port}?encryption=none&${params.toString()}#${name}`;
    }
    return `trojan://${node.id}@${node.address}:${node.port}?${params.toString()}#${name}`;
}

export function linksToBase64(links: string[]): string {
    return btoa(links.join('\n'));
}

export function nodesToBase64(nodes: ProxyNode[]): string {
    return linksToBase64(nodes.map(nodeToLink));
}
