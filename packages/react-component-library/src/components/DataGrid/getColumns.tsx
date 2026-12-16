'use client'

import React from 'react'
import {
  IconKeyboardArrowDown,
  IconKeyboardArrowRight,
} from '@royalnavy/icon-library'
import { type ColumnDef, type Row } from '@tanstack/react-table'

import { IndeterminateCheckbox } from '../Checkbox'
import { Popover } from '../Popover'
import { useExternalId } from '../../hooks/useExternalId'
import { StyledVisuallyHiddenText } from '../../styled-components/partials/StyledVisuallyHiddenText'
import {
  StyledExpandButton,
  StyledControlCell,
  StyledDisabledReason,
  StyledDisabledReasonTarget,
  StyledDisabledReasonWrapper,
} from './partials'

export type GetRowSelectionDisabledReason<T> = (
  row: Row<T>
) => string | undefined

const RowCheckbox = <T,>({
  row,
  getRowSelectionDisabledReason,
}: {
  row: Row<T>
  getRowSelectionDisabledReason?: GetRowSelectionDisabledReason<T>
}) => {
  const canSelect = row.getCanSelect()
  const disabledReason = canSelect
    ? undefined
    : getRowSelectionDisabledReason?.(row)
  const disabledReasonId = useExternalId('row-selection-disabled-reason')

  const checkbox = (
    <IndeterminateCheckbox
      checked={row.getIsSelected()}
      disabled={!canSelect}
      indeterminate={row.getIsSomeSelected()}
      onChange={row.getToggleSelectedHandler()}
      aria-labelledby={row.id}
      aria-describedby={disabledReason ? disabledReasonId : undefined}
    />
  )

  if (!disabledReason) {
    return checkbox
  }

  return (
    <>
      <StyledDisabledReasonWrapper>
        <Popover
          arrowPadding={4}
          closeDelay={0}
          content={
            <StyledDisabledReason>{disabledReason}</StyledDisabledReason>
          }
        >
          {/* Disabled inputs don't fire mouse events, so the wrapper does */}
          <StyledDisabledReasonTarget data-testid="data-grid-row-selection-disabled">
            {checkbox}
          </StyledDisabledReasonTarget>
        </Popover>
      </StyledDisabledReasonWrapper>
      <StyledVisuallyHiddenText id={disabledReasonId}>
        {disabledReason}
      </StyledVisuallyHiddenText>
    </>
  )
}

export function getColumns<T>(
  columns: ColumnDef<T>[],
  enableRowSelection?: boolean,
  hideCheckboxes?: boolean,
  hasSubRows?: boolean,
  getRowSelectionDisabledReason?: GetRowSelectionDisabledReason<T>
): ColumnDef<T>[] | undefined {
  if ((!enableRowSelection || hideCheckboxes) && !hasSubRows) {
    return columns
  }

  const showCheckboxes = enableRowSelection && !hideCheckboxes

  const rowSelectExpandColumn: ColumnDef<T> = {
    id: 'select-expand',
    header: ({ table }) => {
      const {
        getIsAllRowsSelected,
        getIsSomeRowsSelected,
        getToggleAllRowsSelectedHandler,
        getToggleAllRowsExpandedHandler,
        getIsAllRowsExpanded,
        getCanSomeRowsExpand,
      } = table

      const anySelectedGlobally =
        Object.keys(table.getState().rowSelection || {}).length > 0

      const isAllSelectedOnPage = getIsAllRowsSelected()
      const isSomeSelectedOnPage = getIsSomeRowsSelected()

      const isIndeterminate =
        isSomeSelectedOnPage || (anySelectedGlobally && !isAllSelectedOnPage)

      return (
        <>
          {showCheckboxes && (
            <IndeterminateCheckbox
              checked={isAllSelectedOnPage}
              indeterminate={isIndeterminate}
              onChange={getToggleAllRowsSelectedHandler()}
              aria-label="Select / deselect all rows"
            />
          )}
          {getCanSomeRowsExpand() && (
            <StyledExpandButton
              onClick={getToggleAllRowsExpandedHandler()}
              aria-label="Expand / collapse all rows"
            >
              {getIsAllRowsExpanded() ? (
                <IconKeyboardArrowDown />
              ) : (
                <IconKeyboardArrowRight />
              )}
            </StyledExpandButton>
          )}
        </>
      )
    },
    cell: ({ row }) => {
      const { getToggleExpandedHandler, getIsExpanded, getCanExpand, depth } =
        row

      return (
        <StyledControlCell $depth={depth}>
          {showCheckboxes && (
            <RowCheckbox
              row={row}
              getRowSelectionDisabledReason={getRowSelectionDisabledReason}
            />
          )}
          {getCanExpand() && (
            <StyledExpandButton
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation()
                getToggleExpandedHandler()()
              }}
              aria-expanded={getIsExpanded()}
              aria-label="Expand / collapse row"
            >
              {getIsExpanded() ? (
                <IconKeyboardArrowDown />
              ) : (
                <IconKeyboardArrowRight />
              )}
            </StyledExpandButton>
          )}
        </StyledControlCell>
      )
    },
  }

  return [rowSelectExpandColumn, ...columns]
}
