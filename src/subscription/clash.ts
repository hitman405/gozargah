/**
 * Gozargah Panel — Clash/Mihomo YAML config builder
 * (Fragment is an Xray-core feature; Clash configs omit it.)
 */

import { GUser, GozargahSettings } from '../types';
import { ProxyNode, buildNodes, workerHost } from './nodes';

export function buildClashConfig(user: GUser, settings: GozargahSettings, url: URL): string {
    const nodes: ProxyNode[] = buildNodes(user, settings, workerHost(url));
    const proxies = nodes.map(n => {
        if (n.proto === 'vless') {
            return {
                name: n.name, type: 'vless', server: n.address, port: n.port,
                uuid: n.id, tls: true, udp: true, network: 'ws',
                servername: n.sni, 'client-fingerprint': 'chrome',
                'skip-cert-verify': false,
                'ws-opts': { path: n.path, headers: { Host: n.host } },
            };
        }
        return {
            name: n.name, type: 'trojan', server: n.address, port: n.port,
            password: n.id, tls: true, udp: true, network: 'ws',
            sni: n.sni, 'skip-cert-verify': false,
            'ws-opts': { path: n.path, headers: { Host: n.host } },
        };
    });

    const names = nodes.map(n => n.name);

    const rules: string[] = [];
    if (settings.bypassAds) rules.push('RULE-SET,ads,REJECT');
    if (settings.bypassPorn) rules.push('RULE-SET,porn,REJECT');
    if (settings.bypassIran) {
        rules.push('RULE-SET,ir-domains,DIRECT');
        rules.push('RULE-SET,ir-ips,DIRECT,no-resolve');
        rules.push('GEOIP,IR,DIRECT');
    }
    if (settings.blockQuic) rules.push('AND,((NETWORK,udp),(DST-PORT,443)),REJECT');
    rules.push('MATCH,Gozargah-Auto');

    const yamlProxies = proxies.map(p => yamlProxyBlock(p)).join('\n');

    return `# Gozargah Panel — Clash/Mihomo config
# Generated for ${user.username} at ${new Date().toISOString()}
port: 7890
socks-port: 7891
mixed-port: 7892
allow-lan: false
mode: rule
log-level: warning
ipv6: false

dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - 1.1.1.1
    - 1.0.0.1
  default-nameserver:
    - 8.8.8.8

proxy-groups:
  - name: Gozargah-Auto
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    proxies: ${JSON.stringify(names)}
  - name: Gozargah-Manual
    type: select
    proxies: ['Gozargah-Auto', ${names.map(n => JSON.stringify(n)).join(', ')}]

rule-providers:
  ads:
    type: http
    behavior: domain
    url: https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/reject.txt
    path: ./rules/reject.txt
    interval: 86400
  porn:
    type: http
    behavior: domain
    url: https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/porn.txt
    path: ./rules/porn.txt
    interval: 86400
  ir-domains:
    type: http
    behavior: domain
    url: https://raw.githubusercontent.com/chocolate4u/Iran-clash-rules/release/domain.txt
    path: ./rules/ir-domain.txt
    interval: 86400
  ir-ips:
    type: http
    behavior: ipcidr
    url: https://raw.githubusercontent.com/chocolate4u/Iran-clash-rules/release/ip.txt
    path: ./rules/ir-ip.txt
    interval: 86400

rules:
${rules.map(r => '  - ' + r).join('\n')}

proxies:
${yamlProxies}
`;
}

function yamlProxyBlock(p: any): string {
    const lines = [`  - name: ${JSON.stringify(p.name)}`, `    type: ${p.type}`, `    server: ${p.server}`, `    port: ${p.port}`];
    if (p.type === 'vless') lines.push(`    uuid: ${p.uuid}`, `    tls: true`, `    udp: true`, `    network: ${p.network}`, `    servername: ${p.servername}`, `    client-fingerprint: chrome`);
    if (p.type === 'trojan') lines.push(`    password: ${JSON.stringify(p.password)}`, `    tls: true`, `    udp: true`, `    network: ${p.network}`, `    sni: ${p.sni}`);
    lines.push(`    ws-opts:`, `      path: ${JSON.stringify(p['ws-opts'].path)}`, `      headers:`, `        Host: ${p['ws-opts'].headers.Host}`);
    return lines.join('\n');
}
