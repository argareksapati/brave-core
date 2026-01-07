/* Copyright (c) 2026 The Brave Authors. All rights reserved.
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this file,
 * You can obtain one at https://mozilla.org/MPL/2.0/. */

import { color, radius, spacing } from '@brave/leo/tokens/css/variables'
import { scoped } from '$web-common/scoped_css'

export const style = scoped.css`
  & {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 24px;
  }

  .selected {
    --leo-icon-size: 40px;

    padding: ${spacing['2Xl']} ${spacing['3Xl']};
    border-radius: ${radius.xl};
    background: ${color.material.regular};
    display: flex;
    align-items: center;
    gap: ${spacing['2Xl']};

    h3 {
      flex: 1 1 auto;
      opacity: 0.9;
    }

    .carat {
      --leo-icon-size: 20px;
    }
  }

  .data-types {
    padding: ${spacing['3Xl']};
    border-radius: ${radius.xl};
    background: ${color.material.regular};
    display: flex;
    flex-direction: column;
    gap: ${spacing['3Xl']};

    h4 {
      opacity: 0.9;
    }

    .list {
      border-radius: ${radius.m};
      border: solid 1px ${color.divider.subtle};
      display: flex;
      flex-direction: column;

      > * {
        padding: ${spacing.l} ${spacing.xl};
        border-bottom: solid 1px ${color.divider.subtle};

        &:last-child {
          border-bottom: none;
        }

        leo-checkbox {
          width: 100%;
        }
      }
    }
  }
`
