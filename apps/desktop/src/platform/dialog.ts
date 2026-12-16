import * as remote from '@electron/remote';

import l from '../../../../packages/client/src/lib/localize';

function confirmOptions(
  message: string,
  defaultNo: boolean
): Electron.MessageBoxOptions {
  return {
    message,
    title: l('title'),
    type: 'question',
    buttons: [l('confirmYes'), l('confirmNo')],
    defaultId: defaultNo ? 1 : 0,
    cancelId: 1
  };
}

export class Dialog {
  //TODO Clean up the way these functions are used, so we don't need two similarly (but different) named functions for the sync and async variant

  static confirmDialog(message: string, defaultNo: boolean = false): boolean {
    const result = remote.dialog.showMessageBoxSync(
      confirmOptions(message, defaultNo)
    );

    return result === 0;
  }

  //In ye olden days, this worked synchronously. But since it's expected to be called in shared modules
  //And those modules might not have confirmation dialogs that run synchronously, we need this specific function here
  /**
   * Asks the user to confirm a question
   * @returns A promise representing either a "Yes" answer, or in case it's false a "No"/ dismissal
   */
  static async confirm(
    message: string,
    defaultNo: boolean = false
  ): Promise<boolean> {
    const options = confirmOptions(message, defaultNo);
    // the async box doesn't block the renderer, so parent it to the window to keep it modal
    const window = remote.getCurrentWindow();
    const result = window
      ? await remote.dialog.showMessageBox(window, options)
      : await remote.dialog.showMessageBox(options);

    return result.response === 0;
  }
}
