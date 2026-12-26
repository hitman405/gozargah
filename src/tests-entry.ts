/**
 * Gozargah Panel — test entry (exports internals for smoke tests)
 * Not included in the production bundle.
 */

export { sha224, sha224Pure, trojanHashHex, hex, b64encode, b64decode, isCloudflareIP, uuidv4, randomHex } from './utils';
export { x25519, generateWireguardKeyPair } from './crypto/x25519';
export { parseTarget } from './protocols/common';
export { bytesToUuid } from './protocols/ws-util';
export { signJwt, verifyJwt } from './auth';

export { nodesToBase64, nodeToLink, buildNodes } from './subscription/nodes';
export { buildClashConfig } from './subscription/clash';
export { buildSingboxConfig } from './subscription/singbox';
export { buildXrayConfig } from './subscription/xray';

import { renderPanel } from './handlers/panel';
import { renderLanding } from './pages/landing';

export function renderPanelHtml(securePath: string): Promise<string> {
    return renderPanel(securePath).text();
}
export function renderLandingHtml(): Promise<string> {
    return renderLanding().text();
}
