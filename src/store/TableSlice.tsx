import type { Table } from "@/api/TableAPI"
import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface TableState {
  tables: Table[]
  originalTables: Table[]
}

const initialState: TableState = {
  tables: [],
  originalTables: [],
}

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setTables: (state, action: PayloadAction<Table[]>) => {
      state.tables = action.payload
    },
    setOriginalTables: (state, action: PayloadAction<Table[]>) => {
      state.originalTables = action.payload
    },
    updateTable: (state, action: PayloadAction<{ id: string; patch: Partial<Table> }>) => {
      const { id, patch } = action.payload
      const idx = state.tables.findIndex(t => t._id === id)
      if (idx !== -1) {
        state.tables[idx] = { ...state.tables[idx], ...patch }
      }
    },
    resetTables: state => {
      state.tables = state.originalTables
    },
  },
})

export const { setTables, setOriginalTables, updateTable, resetTables } = tableSlice.actions
export default tableSlice.reducer
