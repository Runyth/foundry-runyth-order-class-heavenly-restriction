// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Daniel Braniewski. See the LICENSE file for rights and obligations.
import { MODULE_ID, SETTING_KEYS } from "./constants.mjs";

function canReadSettings() {
  return typeof game !== "undefined" && game?.settings?.settings?.has(`${MODULE_ID}.${SETTING_KEYS.debugLogging}`);
}

export const logger = Object.freeze({
  debug(...args) {
    if (canReadSettings() && game.settings.get(MODULE_ID, SETTING_KEYS.debugLogging)) {
      console.debug(`[${MODULE_ID}]`, ...args);
    }
  },
  info(...args) {
    console.info(`[${MODULE_ID}]`, ...args);
  },
  warn(...args) {
    console.warn(`[${MODULE_ID}]`, ...args);
  },
  error(...args) {
    console.error(`[${MODULE_ID}]`, ...args);
  }
});
