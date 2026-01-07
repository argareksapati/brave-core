/* Copyright (c) 2026 The Brave Authors. All rights reserved.
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this file,
 * You can obtain one at https://mozilla.org/MPL/2.0/. */

import * as React from 'react'
import Button from '@brave/leo/react/button'

import { BrowserProfile, ImportDataType } from '../api/welcome_api'
import { getString } from '../lib/strings'
import { useStepTransition } from './use_step_transition'
import { useWelcomeApi } from '../api/welcome_api_context'
import { getProfileDataTypes } from '../lib/import_profile_helper'
import { ImportProfileSelector } from './import_profile_selector'
import { ImportProfileDetail } from './import_profile_detail'

import { style } from './import_step.style'

interface Props {
  onBack: () => void
  onNext: () => void
}

export function ImportStep(props: Props) {
  useStepTransition()

  const api = useWelcomeApi()

  const [selectedProfile, setSelectedProfile] =
    React.useState<BrowserProfile | null>(null)
  const [dataTypes, setDataTypes] = React.useState<ImportDataType[]>([])

  const profiles = api.useGetBrowserProfilesForImport().data
  if (!profiles || profiles.length === 0) {
    return
  }

  function onSelectProfile(profile: BrowserProfile | null) {
    setSelectedProfile(profile)
    setDataTypes(getProfileDataTypes(profile))
  }

  return (
    <div
      data-css-scope={style.scope}
      className='step-view'
    >
      <div className='step-content'>
        <div className='step-text'>
          <h1>{getString('WELCOME_PAGE_IMPORT_STEP_TITLE')}</h1>
          <p>{getString('WELCOME_PAGE_IMPORT_STEP_TEXT1')}</p>
          <p>{getString('WELCOME_PAGE_IMPORT_STEP_TEXT2')}</p>
        </div>
        <div className='step-ui'>
          {selectedProfile ? (
            <ImportProfileDetail
              profile={selectedProfile}
              onClearSelectedProfile={() => onSelectProfile(null)}
              dataTypes={dataTypes}
              onDataTypeChanged={(type, checked) => {
                const set = new Set(dataTypes)
                if (checked) {
                  set.add(type)
                } else {
                  set.delete(type)
                }
                setDataTypes([...set])
              }}
            />
          ) : (
            <ImportProfileSelector
              profiles={profiles}
              onSelect={onSelectProfile}
            />
          )}
        </div>
      </div>
      <footer>
        <div className='back'>
          <Button
            kind='plain-faint'
            size='large'
            onClick={props.onBack}
          >
            {getString('WELCOME_PAGE_BACK_BUTTON_LABEL')}
          </Button>
        </div>
        <div className='forward'>
          <Button
            kind='plain-faint'
            size='large'
            onClick={props.onNext}
          >
            {getString('WELCOME_PAGE_SKIP_IMPORT_BUTTON_LABEL')}
          </Button>
          <Button
            kind='filled'
            size='large'
            onClick={props.onNext}
            isDisabled={!selectedProfile || dataTypes.length === 0}
          >
            {getString('WELCOME_PAGE_IMPORT_BUTTON_LABEL')}
          </Button>
        </div>
      </footer>
    </div>
  )
}
