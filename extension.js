const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('tmtxtVscodeUtils.renameFile', () => {
      return vscode.commands.executeCommand('renameFile');
    })
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
