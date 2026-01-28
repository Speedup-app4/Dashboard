import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  // Lưu ID hoặc Title của menu cha đang mở (để xử lý Accordion)
  openedMenu: "",
  // Lưu Path của trang hiện tại đang đứng (để tô màu Active)
  activePath: "",
  toggled: "", // cho sidebar thu nhỏ/mở rộng
}

export const settingSlice = createSlice({
  name: "setting",
  initialState,
  reducers: {
    // Click vào menu cha: nếu trùng thì đóng (collapse), khác thì mở (expand)
    setOpenedMenu: (state, action) => {
      state.openedMenu = state.openedMenu === action.payload ? "" : action.payload
    },
    // Khi chuyển trang hoặc reload: xác định vị trí đang đứng
    setActivePath: (state, action) => {
      state.activePath = action.payload
    },
    // Force mở menu cha khi biết path con (dùng khi reload trang)
    forceOpenParent: (state, action) => {
      state.openedMenu = action.payload
    },
    setToggled: (state, action) => {
      state.toggled = action.payload
    },
  },
})

export const { setOpenedMenu, setActivePath, forceOpenParent, setToggled } = settingSlice.actions
export default settingSlice.reducer
