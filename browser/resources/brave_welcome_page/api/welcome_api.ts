/* Copyright (c) 2026 The Brave Authors. All rights reserved.
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this file,
 * You can obtain one at https://mozilla.org/MPL/2.0/. */

import { createInterfaceApi, state } from '$web-common/api'
import { addWebUiListener, sendWithPromise } from 'chrome://resources/js/cr.js'

export enum P3APhase {
  Welcome = 0,
  Import = 1,
  Consent = 2,
  Finished = 3,
}

export interface DefaultBrowserInfo {
  canBeDefault: boolean
  isDefault: boolean
  isDisabledByPolicy: boolean
  isUnknownError: boolean
}

export const importDataTypes = [
  'autofillFormData',
  'extensions',
  'favorites',
  'history',
  'passwords',
  'search',
] as const

export type ImportDataType = (typeof importDataTypes)[number]

export interface BrowserProfile {
  index: number
  name: string
  profileName: string
  autofillFormData: boolean
  extensions: boolean
  favorites: boolean
  history: boolean
  passwords: boolean
  search: boolean
}

export type ImportDataStatus = '' | 'inProgress' | 'succeeded' | 'failed'

export function createWelcomeApi() {
  const api = createInterfaceApi({
    endpoints: {
      getDefaultBrowser: {
        query: () => sendWithPromise<string>('getDefaultBrowser'),
      },
      getWelcomeCompleteURL: {
        query: () => sendWithPromise<string>('getWelcomeCompleteURL'),
      },
      getDefaultBrowserState: {
        query: () =>
          sendWithPromise<DefaultBrowserInfo>('requestDefaultBrowserState'),
      },
      getBrowserProfilesForImport: {
        query: () =>
          sendWithPromise<BrowserProfile[]>('initializeImportDialog'),
      },
      importDataStatus: state<ImportDataStatus>(''),
    },

    actions: {
      recordP3A: (phase: P3APhase) => chrome.send('recordP3A', [phase]),

      setP3AEnabled: (enabled: boolean) =>
        chrome.send('setP3AEnabled', [enabled]),

      setMetricsReportingEnabled: (enabled: boolean) =>
        chrome.send('setMetricsReportingEnabled', [enabled]),

      openSettingsPage: () => chrome.send('openSettingsPage'),

      enableWebDiscovery: () => chrome.send('enableWebDiscovery'),

      setAsDefaultBrowser: () => chrome.send('setAsDefaultBrowser'),

      importData: (profileIndex: number, types: Set<ImportDataType>) =>
        chrome.send('importData', [profileIndex, importTypesToDict(types)]),

      importFromBookmarksFile: () => chrome.send('importFromBookmarksFile'),
    },
  })

  addWebUiListener('import-data-status-changed', (status: unknown) => {
    switch (status) {
      case 'inProgress':
      case 'failed':
      case 'succeeded':
        api.importDataStatus.update(status)
        break
      default:
        api.importDataStatus.update('')
        break
    }
  })

  // TODO: Possibly listen to 'brave-import-data-status-changed'. It may give
  // more granular data.

  return api
}

export type WelcomeApi = ReturnType<typeof createWelcomeApi>

function importTypesToDict(types: Set<ImportDataType>) {
  let dict: any = {}
  for (const type of types) {
    dict[importTypeToDialogKey(type)] = true
  }
  return dict
}

function importTypeToDialogKey(type: ImportDataType) {
  switch (type) {
    case 'autofillFormData':
      return 'import_dialog_autofill_form_data'
    case 'extensions':
      return 'import_dialog_extensions'
    case 'favorites':
      return 'import_dialog_bookmarks'
    case 'history':
      return 'import_dialog_history'
    case 'passwords':
      return 'import_dialog_saved_passwords'
    case 'search':
      return 'import_dialog_search_engine'
  }
}
