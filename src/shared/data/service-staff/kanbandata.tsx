export const Option1 = [
  { value: "Tầng Trệt", label: "Khu Vực Tầng Trệt" },
  { value: "Newest", label: "Khu Vực Tầng 1" },
  { value: "Date Added", label: "Khu Vực Tầng 2" },
  { value: "Type", label: "Khu Vực Ngoài trời" },
]

export const cars = [
  { value: 1, label: "Admin" },
  { value: 2, label: "Authentication" },
  { value: 3, label: "Designing" },
  { value: 4, label: "Development" },
  { value: 5, label: "Finance" },
  { value: 5, label: "Marketing" },
]

export const simpleItems1 = [
  { value: 1, label: "Angelina May" },
  { value: 2, label: "Hercules Jhon" },
  { value: 3, label: "Kairar Advin" },
  { value: 4, label: "Mayour Kim" },
]

export const KanbanCards = [
  {
    createdDate: "16:19 PM",
    daysLeft: 1,
    tags: ["Gọi món"],
    title: "Table 05",
    Content: true,
    description: "Gọi món.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:20 PM",
    daysLeft: 2,
    tags: ["Thanh toán"],
    title: "Table 06",
    Content: true,
    description: "Thanh toán.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:21 PM",
    daysLeft: 6,
    tags: ["Dọn bàn"],
    title: "Table 07",
    Content: true,
    description: "Dọn bàn.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
]

export const kanbanCardswarning = [
  {
    createdDate: "16:19 PM",
    daysLeft: 1,
    tags: ["Gọi món"],
    title: "Table 08",
    Content: true,
    description: "Gọi món.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:20 PM",
    daysLeft: 5,
    tags: ["Thanh toán"],
    title: "Table 09",
    Content: true,
    description: "Thanh toán.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
]

export const kanbanCardsinfo = [
  {
    createdDate: "16:19 PM",
    daysLeft: 7,
    tags: ["Gọi món"],
    title: "Table 15",
    Content: true,
    description: "Gọi món.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:20 PM",
    daysLeft: 15,
    tags: ["Thanh toán"],
    title: "Table 17",
    Content: true,
    description: "Thanh toán.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:21 PM",
    daysLeft: 17,
    tags: ["Dọn bàn"],
    title: "Table 18",
    Content: true,
    description: "Dọn bàn.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
]

export const kanbanCardsdanger = [
  {
    createdDate: "16:19 PM",
    daysLeft: 1,
    tags: ["Gọi món"],
    title: "Table 25",
    Content: true,
    description: "Gọi món.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
]

export const kanbanCardsuccess = [
  {
    createdDate: "16:19 PM",
    daysLeft: 2,
    tags: ["Gọi món"],
    title: "Table 35",
    Content: true,
    description: "Gọi món.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:20 PM",
    daysLeft: 3,
    tags: ["Thanh toán"],
    title: "Table 30",
    Content: true,
    description: "Thanh toán.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
  {
    createdDate: "16:21 PM",
    daysLeft: 4,
    tags: ["Dọn bàn"],
    title: "Table 31",
    Content: true,
    description: "Dọn bàn.",
    comments: "02",
    likes: "12",
    avatars: [],
  },
]

//*==================================================================================================

export type TableStatus = "CLEAN" | "ORDER" | "PAYMENT"

export interface TableCard {
  tableNum: number
  station: number
  tableStatus: TableStatus[]
  requestCount: number
  isCompleted: boolean
  createdAt: number
  isActive: boolean
}

//* 11h 6/1/2026
export const BASE_TIME = new Date(2026, 5, 1, 11, 0, 0, 0).getTime()

export const LIST_CARD = [
  {
    tableNum: 1,
    station: 1,
    tableStatus: ["ORDER"],
    requestCount: 1,
    createdAt: BASE_TIME - 2 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 2,
    station: 2,
    tableStatus: ["PAYMENT"],
    requestCount: 2,
    createdAt: BASE_TIME - 5 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 3,
    station: 3,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 8 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 4,
    station: 4,
    tableStatus: ["ORDER", "PAYMENT"],
    requestCount: 3,
    createdAt: BASE_TIME - 11 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 5,
    station: 5,
    tableStatus: ["PAYMENT"],
    requestCount: 1,
    createdAt: BASE_TIME - 14 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 6,
    station: 1,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 17 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 7,
    station: 2,
    tableStatus: ["ORDER"],
    requestCount: 5,
    createdAt: BASE_TIME - 20 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 8,
    station: 3,
    tableStatus: ["PAYMENT"],
    requestCount: 1,
    createdAt: BASE_TIME - 23 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 9,
    station: 4,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 26 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 10,
    station: 5,
    tableStatus: ["ORDER"],
    requestCount: 1,
    createdAt: BASE_TIME - 29 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 11,
    station: 1,
    tableStatus: ["PAYMENT"],
    requestCount: 2,
    createdAt: BASE_TIME - 32 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 12,
    station: 2,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 35 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 13,
    station: 3,
    tableStatus: ["ORDER"],
    requestCount: 1,
    createdAt: BASE_TIME - 38 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 14,
    station: 4,
    tableStatus: ["PAYMENT", "ORDER"],
    requestCount: 4,
    createdAt: BASE_TIME - 41 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
  {
    tableNum: 15,
    station: 5,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 44 * 60 * 1000,
    isCompleted: false,
    isActive: true,
  },
] as TableCard[]

export const LIST_CARD_COMPLETED = [
  {
    tableNum: 21,
    station: 1,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 3 * 60 * 1000,
    isCompleted: true,
    isActive: true,
  },
  {
    tableNum: 22,
    station: 2,
    tableStatus: ["PAYMENT"],
    requestCount: 1,
    createdAt: BASE_TIME - 7 * 60 * 1000,
    isCompleted: true,
    isActive: true,
  },
  {
    tableNum: 23,
    station: 3,
    tableStatus: ["ORDER"],
    requestCount: 1,
    createdAt: BASE_TIME - 12 * 60 * 1000,
    isCompleted: true,
    isActive: true,
  },
  {
    tableNum: 24,
    station: 1,
    tableStatus: ["NONE"],
    requestCount: 1,
    createdAt: BASE_TIME - 18 * 60 * 1000,
    isCompleted: true,
    isActive: true,
  },
  {
    tableNum: 25,
    station: 2,
    tableStatus: ["CLEAN"],
    requestCount: 1,
    createdAt: BASE_TIME - 27 * 60 * 1000,
    isCompleted: true,
    isActive: true,
  },
] as TableCard[]

export const SERVICE_TABLES = Array.from({ length: 25 }, (_, i) => ({
  tableNum: i + 1,
  station: (i % 5) + 1,
  isActive: true,
}))

export const STATIONS = [1, 2, 3, 4, 5]
