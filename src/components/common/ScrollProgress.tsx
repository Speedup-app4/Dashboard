import { useEffect, useRef } from "react"

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight

      const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0

      if (progressRef.current) {
        progressRef.current.style.width = `${percent}%`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return <div ref={progressRef} className="progress-top-bar" />
}
