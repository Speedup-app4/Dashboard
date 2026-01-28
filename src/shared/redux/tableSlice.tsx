import type { TableCard } from "@/shared/data/service-staff/kanbandata"
import type { PayloadAction } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"

interface ListTableState {
  listTable: TableCard[]
}

const initialState: ListTableState = {
  listTable: [],
}

const listTableSlice = createSlice({
  name: "listTable",
  initialState,
  reducers: {
    setListTable(state, action: PayloadAction<TableCard[]>) {
      state.listTable = action.payload
    },

    addTable(state, action: PayloadAction<TableCard>) {
      const exist = state.listTable.find(t => t.tableNum === action.payload.tableNum)
      if (!exist) state.listTable.push(action.payload)
    },

    removeTable(state, action: PayloadAction<number>) {
      state.listTable = state.listTable.filter(t => t.tableNum !== action.payload)
    },

    updateTable(state, action: PayloadAction<Partial<TableCard> & { tableNum: number }>) {
      const index = state.listTable.findIndex(t => t.tableNum === action.payload.tableNum)

      if (index !== -1) {
        state.listTable[index] = {
          ...state.listTable[index],
          ...action.payload,
        }
      }
    },

    clearTable(state) {
      state.listTable = []
    },
  },
})

export const { setListTable, addTable, removeTable, updateTable, clearTable } = listTableSlice.actions

export const listTableReducer = listTableSlice.reducer
