/**
 * Gozargah Panel — default settings & operator presets
 */

import { GozargahSettings, OperatorPresetKey } from './types';
import { randomHex } from './utils';

export const OPERATOR_PRESETS: Record<OperatorPresetKey, { label: string; labelFa: string; ports: number[]; fragment: { packets: string; delay: number } }> = {
    default:  { label: 'Default',              labelFa: 'پیش‌فرض',              ports: [443, 2053, 2083, 2087, 2096, 8443], fragment: { packets: '1-3', delay: 25 } },
    mci:      { label: 'Hamrah-e-Aval (MCI)',  labelFa: 'همراه اول',            ports: [443, 2053, 2096, 8443],             fragment: { packets: '1-3', delay: 30 } },
    irancell: { label: 'Irancell',             labelFa: 'ایرانسل',              ports: [443, 2083, 2087, 8443],             fragment: { packets: '1-5', delay: 20 } },
    rightel:  { label: 'Rightel',              labelFa: 'رایتل',                ports: [443, 2053, 2087, 8443],             fragment: { packets: '1-3', delay: 25 } },
    irtel:    { label: 'TIC (Shatel/MKN)',     labelFa: 'مخابرات/شاتل',         ports: [443, 2053, 2083, 2096],             fragment: { packets: '1-3', delay: 30 } },
    gaming:   { label: 'Gaming (Low latency)', labelFa: 'گیمینگ (تأخیر کم)',    ports: [443, 8443],                         fragment: { packets: '1-1', delay: 10 } },
};

export const DEFAULT_CLEAN_IP_HINTS = [
    '104.16.0.0/13 · 104.24.0.0/14 ranges',
    '172.64.0.0/13 ranges',
    'Use the built-in Scanner tab to discover the best IPs for your ISP',
];

export function DEFAULT_SETTINGS(): GozargahSettings {
    return {
        version: 1,
        securePath: randomHex(6),
        adminUser: 'admin',

        proxyIps: [],
        cleanIps: [],
        ports: [443, 2053, 2083, 2087, 2096, 8443],
        sniDomains: [],

        fragment: { enabled: false, packets: '1-3', delay: 25 },
        blockQuic: true,
        bypassIran: true,
        bypassAds: true,
        bypassPorn: false,
        operatorPreset: 'default',
        ech: false,
        nat64Enabled: false,
        nat64Prefix: '2602:fc59:b0:64::',

        warpEnabled: false,
        warpAccount: null,

        subTitle: 'Gozargah',
        subUpdateInterval: 12,
        maxNodesPerSub: 24,

        pwdHash: '',
        jwtSecret: '',

        reqCountTotal: 0,
        reqCountDay: new Date().toISOString().slice(0, 10),
        reqCountToday: 0,
    };
}
