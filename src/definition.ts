/** The remote server the extension hands to VS Code. Pure data: no editor API, so it can be tested alone. */

export const SERVER_URL = 'https://mcp.turbonotify.com';
export const SERVER_LABEL = 'WhatsApp by Turbo Notify';
export const PROVIDER_ID = 'turboNotifyWhatsapp';

export interface HttpServerData {
  readonly label: string;
  readonly url: string;
  readonly version: string;
}

/** `version` is the extension version: when it changes, VS Code tells the person the tools may have changed. */
export function serverData(version: string): HttpServerData {
  return { label: SERVER_LABEL, url: SERVER_URL, version };
}
