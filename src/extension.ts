import * as vscode from 'vscode';
import { PROVIDER_ID, serverData } from './definition';

export function activate(context: vscode.ExtensionContext): void {
  const version: string = context.extension.packageJSON.version;
  const provider: vscode.McpServerDefinitionProvider = {
    // No headers: the person signs in with the account through the server's own OAuth, run by VS Code.
    provideMcpServerDefinitions: () => {
      const data = serverData(version);
      return [new vscode.McpHttpServerDefinition(data.label, vscode.Uri.parse(data.url), {}, data.version)];
    },
  };
  context.subscriptions.push(vscode.lm.registerMcpServerDefinitionProvider(PROVIDER_ID, provider));
}

export function deactivate(): void {}
