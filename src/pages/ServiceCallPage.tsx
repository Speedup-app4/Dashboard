import { ServiceRequestAPI, type ServiceStatus } from "@/api/ServieRequestAPI"
import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import logo from "@/assets/images/bavaria/logo.png"
import waiter from "@/assets/images/bavaria/waiter.png"

type Lang = "vi" | "en"

type SelectedAction = {
  type: ServiceStatus
  icon: string
  text: string
  desc: string
}

const TEXT = {
  vi: {
    hello: "Xin chào bạn!",
    table: (table?: number) => `Bàn ${table ?? "--"}`,
    sub: "Chúng tôi đã nhận yêu cầu của bạn ✨🎉",
    sub2: "Nhân viên sẽ đến hỗ trợ ngay trong ít phút...",
    question: "Trong lúc chờ, bạn cần hỗ trợ gì?",
    footer: "❤️ Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi!",

    actions: {
      ORDER: {
        text: "Gọi món",
        desc: "Nhân viên sẽ đến ghi nhận order cho bạn",
        icon: "bi-clipboard-heart",
      },
      CLEAN: {
        text: "Dọn bàn",
        desc: "Nhân viên sẽ đến dọn bàn ngay",
        icon: "bi-stars",
      },
      TOOL: {
        text: "Thêm dụng cụ",
        desc: "Chúng tôi sẽ mang thêm dụng cụ cho bạn",
        icon: "bi-cup-fill",
      },
      PAYMENT: {
        text: "Thanh toán",
        desc: "Nhân viên sẽ đến hỗ trợ thanh toán",
        icon: "bi-cash-coin",
      },
    },
  },
  en: {
    hello: "Hello customer!",
    table: (table?: number) => `Table ${table ?? "--"}`,
    sub: "We have received your request ✨🎉",
    sub2: "Our staff will assist you shortly...",
    question: "What can we help you with?",
    footer: "❤️ Thank you for dining with us!",

    actions: {
      ORDER: {
        text: "Order food",
        desc: "Staff will come to take your order",
        icon: "bi-clipboard-heart",
      },
      CLEAN: {
        text: "Clean up",
        desc: "Staff will clean your table shortly",
        icon: "bi-stars",
      },
      TOOL: {
        text: "More utensils",
        desc: "We will bring additional utensils",
        icon: "bi-cup-fill",
      },
      PAYMENT: {
        text: "Payment",
        desc: "Staff will assist you with payment",
        icon: "bi-cash-coin",
      },
    },
  },
}

export default function ServiceCallPage() {
  const [lang, setLang] = useState<Lang>("vi")
  const [params] = useSearchParams()
  const [selected, setSelected] = useState<SelectedAction | null>(null)

  const table = params.get("table")
  const station = params.get("station")

  const t = useMemo(() => TEXT[lang], [lang])

  useEffect(() => {
    if (!table) return
    ServiceRequestAPI.createServiceRequest(Number(table))
  }, [table, station])

  const handleOnClickRequest = (type: ServiceStatus) => {
    if (!table || selected) return

    ServiceRequestAPI.updateServiceRequest({
      tableNum: Number(table),
      serviceStatus: type,
    })

    const action = t.actions[type as keyof typeof t.actions]

    setSelected({
      type,
      icon: action.icon,
      text: action.text,
      desc: action.desc,
    })
  }

  return (
    <>
      <style>
        {`
        .gradient-bg {
          background: linear-gradient(135deg, #ff3c2d, #ff9800, #ffdd00);
          background-size: 300% 300%;
          animation: gradientMove 8s ease infinite alternate;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }

        .float-bounce {
          animation: floatY 2.2s ease-in-out infinite;
        }

        @keyframes floatY {
          0% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
          100% { transform: translateY(0); }
        }
      `}
      </style>

      <div className="min-vh-100 d-flex flex-column gradient-bg text-white">
        <div className="position-fixed top-0 end-0 p-3">
          <select className="form-select form-select-sm" value={lang} onChange={e => setLang(e.target.value as Lang)}>
            <option value="vi">🇻🇳 VN</option>
            <option value="en">🇺🇸 EN</option>
          </select>
        </div>

        <div className="text-center mt-4">
          <img src={logo} alt="logo" className="img-fluid" style={{ maxWidth: 260 }} />
        </div>

        <div className="text-center mt-3 px-3">
          <h2 className="fw-bold">{t.hello}</h2>
          <h3 className="fw-bolder">{t.table(Number(table))}</h3>

          <p className="mt-2 mb-0">{t.sub}</p>
          <p className="fw-semibold">{t.sub2}</p>

          <img src={waiter} alt="waiter" className="img-fluid my-3 float-bounce" style={{ maxHeight: 200 }} />
        </div>

        {/* Content */}
        <div className="container mb-3">
          <div className="bg-white text-danger rounded-4 shadow p-4 mx-auto" style={{ maxWidth: 500 }}>
            {!selected ? (
              <>
                <h5 className="text-center fw-bold mb-4">{t.question}</h5>

                <div className="row g-3 text-center">
                  {Object.entries(t.actions).map(([key, value]) => (
                    <div className="col-6" key={key}>
                      <button className="btn btn-light w-100 py-3 fw-semibold" onClick={() => handleOnClickRequest(key as ServiceStatus)}>
                        <i className={`bi ${value.icon} fs-3 d-block mb-1`}></i>
                        {value.text}
                      </button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <i className={`bi ${selected.icon} fs-1 mb-3 text-danger`}></i>
                <h5 className="fw-bold mb-2">{selected.text}</h5>
                <p className="mb-0">{selected.desc}</p>
                <div className="mt-3 small opacity-75">⏳ Nhân viên đang di chuyển tới bàn của bạn...</div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-auto pb-3 small opacity-75">
          {t.footer}
          <div>© 2025 Powered by SpeedPOS</div>
        </div>
      </div>
    </>
  )
}
