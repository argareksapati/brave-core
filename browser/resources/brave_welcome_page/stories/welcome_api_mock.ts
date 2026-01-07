/* Copyright (c) 2026 The Brave Authors. All rights reserved.
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this file,
 * You can obtain one at https://mozilla.org/MPL/2.0/. */

import { createInterfaceApi, state } from '$web-common/api'

import {
  WelcomeApi,
  DefaultBrowserInfo,
  BrowserProfile,
  ImportDataStatus,
  ImportDataType,
  P3APhase,
} from '../api/welcome_api'

export function createWelcomeApi(): WelcomeApi {
  return createInterfaceApi({
    endpoints: {
      getDefaultBrowser: state(''),
      getWelcomeCompleteURL: state(''),
      getDefaultBrowserState: state<DefaultBrowserInfo>({
        canBeDefault: true,
        isDefault: true,
        isDisabledByPolicy: false,
        isUnknownError: false,
      }),
      getBrowserProfilesForImport: state<BrowserProfile[]>([
        {
          name: 'Google Chrome Canary Work',
          index: 0,
          profileName: '',
          history: true,
          favorites: true,
          passwords: true,
          search: true,
          autofillFormData: true,
          extensions: true,
        },
        {
          name: 'Microsoft Edge',
          index: 1,
          profileName: '',
          history: true,
          favorites: true,
          passwords: true,
          search: true,
          autofillFormData: true,
          extensions: true,
        },
      ]),
      importDataStatus: state<ImportDataStatus>(''),
    },

    actions: {
      recordP3A: (phase: P3APhase) => {},

      setP3AEnabled: (enabled: boolean) => {},

      setMetricsReportingEnabled: (enabled: boolean) => {},

      openSettingsPage: () => {},

      enableWebDiscovery: () => {},

      setAsDefaultBrowser: () => {},

      importData: (profileIndex: number, types: Set<ImportDataType>) => {},

      importFromBookmarksFile: () => {},
    },
  })
}
