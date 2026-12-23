import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { PROVIDER_ID, SERVER_LABEL, SERVER_URL, serverData } from '../src/definition';

const manifest = JSON.parse(readFileSync(join(__dirname, '..', '..', 'package.json'), 'utf8'));

test('the server is the public MCP address, over https, carrying the extension version', () => {
  const data = serverData('1.5.15');
  assert.equal(data.url, 'https://mcp.turbonotify.com');
  assert.equal(new URL(data.url).protocol, 'https:');
  assert.equal(data.version, '1.5.15');
  assert.equal(data.label, SERVER_LABEL);
});

test('the provider id in the code is the one the manifest contributes', () => {
  const ids = manifest.contributes.mcpServerDefinitionProviders.map((p: { id: string }) => p.id);
  assert.deepEqual(ids, [PROVIDER_ID]);
});

test('the manifest keeps the identity and the listing words that were decided', () => {
  assert.equal(`${manifest.publisher}.${manifest.name}`, 'turbo-notify.whatsapp');
  assert.equal(manifest.displayName, 'WhatsApp by Turbo Notify');
  assert.match(manifest.description, /^Send and read WhatsApp messages/);
  assert.ok(manifest.keywords.includes('whatsapp'));
  assert.ok(!/^0\./.test(manifest.version));
  assert.equal(SERVER_URL, 'https://mcp.turbonotify.com');
});

test('nothing in the manifest points at the private trees', () => {
  assert.ok(!/\.claude|\.private|\.codex|\.gemini/.test(JSON.stringify(manifest)));
});

test('it works in an untrusted folder, or VS Code leaves it off in Restricted Mode', () => {
  assert.equal(manifest.capabilities.untrustedWorkspaces.supported, true);
  assert.equal(manifest.capabilities.virtualWorkspaces, true);
});
