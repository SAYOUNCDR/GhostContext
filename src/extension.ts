import * as vscode from 'vscode';
import { InlineComplitionProvider } from './providers/inlineComplitionProvider';


let provider: InlineComplitionProvider | undefined;
let outputChannel: vscode.OutputChannel | undefined;

export function activate(context: vscode.ExtensionContext) {
	outputChannel = vscode.window.createOutputChannel('GhostContext Tab Complition');
	outputChannel.appendLine('GhostContext Tab Complition Activated'); 

	provider = new InlineComplitionProvider( outputChannel );

	const providerDisposable = vscode.languages.registerInlineCompletionItemProvider(
		{ pattern: "**" },
		provider
	);

	context.subscriptions.push(providerDisposable);
}

export function deactivate() { }
