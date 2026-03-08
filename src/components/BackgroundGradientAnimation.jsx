import { useEffect, useRef, useState } from 'react'

/**
 * Background gradient animation (from frontend inspo).
 * Floating orbs with mix-blend; optional mouse-follow. Non-cyan default palette (violet/indigo).
 */
export function BackgroundGradientAnimation({
  gradientBackgroundStart = 'rgb(6, 14, 36)',
  gradientBackgroundEnd = 'rgb(12, 28, 64)',
  firstColor = '99, 102, 241',
  secondColor = '139, 92, 246',
  thirdColor = '168, 85, 247',
  fourthColor = '79, 70, 229',
  fifthColor = '124, 58, 237',
  pointerColor = '140, 100, 255',
  size = '80%',
  blendingValue = 'hard-light',
  children,
  className = '',
  containerClassName = '',
  interactive = true,
}) {
  const interactiveRef = useRef(null)
  const [curX, setCurX] = useState(0)
  const [curY, setCurY] = useState(0)
  const [tgX, setTgX] = useState(0)
  const [tgY, setTgY] = useState(0)
  const [isSafari, setIsSafari] = useState(false)

  useEffect(() => {
    document.body.style.setProperty('--gradient-background-start', gradientBackgroundStart)
    document.body.style.setProperty('--gradient-background-end', gradientBackgroundEnd)
    document.body.style.setProperty('--first-color', firstColor)
    document.body.style.setProperty('--second-color', secondColor)
    document.body.style.setProperty('--third-color', thirdColor)
    document.body.style.setProperty('--fourth-color', fourthColor)
    document.body.style.setProperty('--fifth-color', fifthColor)
    document.body.style.setProperty('--pointer-color', pointerColor)
    document.body.style.setProperty('--size', size)
    document.body.style.setProperty('--blending-value', blendingValue)
  }, [
    gradientBackgroundStart,
    gradientBackgroundEnd,
    firstColor,
    secondColor,
    thirdColor,
    fourthColor,
    fifthColor,
    pointerColor,
    size,
    blendingValue,
  ])

  useEffect(() => {
    function move() {
      if (!interactiveRef.current) return
      const nextX = curX + (tgX - curX) / 20
      const nextY = curY + (tgY - curY) / 20
      setCurX(nextX)
      setCurY(nextY)
      interactiveRef.current.style.transform = `translate(${Math.round(nextX)}px, ${Math.round(nextY)}px)`
    }
    move()
  }, [curX, curY, tgX, tgY])

  useEffect(() => {
    setIsSafari(/^((?!chrome|android).)*safari/i.test(navigator.userAgent))
  }, [])

  const handleMouseMove = (e) => {
    if (!interactiveRef.current) return
    const rect = interactiveRef.current.getBoundingClientRect()
    setTgX(e.clientX - rect.left)
    setTgY(e.clientY - rect.top)
  }

  return (
    <div
      className={`relative top-0 left-0 min-h-screen w-screen overflow-hidden bg-[linear-gradient(40deg,var(--gradient-background-start),var(--gradient-background-end))] ${containerClassName}`}
    >
      <svg className="hidden" aria-hidden>
        <defs>
          <filter id="blurMe">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div
        className={`gradients-container pointer-events-none absolute inset-0 z-0 h-full w-full ${
          isSafari ? 'blur-2xl' : '[filter:url(#blurMe)_blur(40px)]'
        }`}
      >
        <div
          className="absolute w-[var(--size)] h-[var(--size)] top-[calc(50%-var(--size)/2)] left-[calc(50%-var(--size)/2)] [transform-origin:center_center] animate-first opacity-100 [background:radial-gradient(circle_at_center,rgba(var(--first-color),_1)_0,rgba(var(--first-color),_1)_50%)_no-repeat] [mix-blend-mode:var(--blending-value)]"
        />
        <div
          className="absolute w-[var(--size)] h-[var(--size)] top-[calc(50%-var(--size)/2)] left-[calc(50%-var(--size)/2)] [transform-origin:calc(50%-400px)] animate-second opacity-100 [background:radial-gradient(circle_at_center,rgba(var(--second-color),_0.8)_0,rgba(var(--second-color),_0)_50%)_no-repeat] [mix-blend-mode:var(--blending-value)]"
        />
        <div
          className="absolute w-[var(--size)] h-[var(--size)] top-[calc(50%-var(--size)/2)] left-[calc(50%-var(--size)/2)] [transform-origin:calc(50%+400px)] animate-third opacity-100 [background:radial-gradient(circle_at_center,rgba(var(--third-color),_0.8)_0,rgba(var(--third-color),_0)_50%)_no-repeat] [mix-blend-mode:var(--blending-value)]"
        />
        <div
          className="absolute w-[var(--size)] h-[var(--size)] top-[calc(50%-var(--size)/2)] left-[calc(50%-var(--size)/2)] [transform-origin:calc(50%-200px)] animate-fourth opacity-70 [background:radial-gradient(circle_at_center,rgba(var(--fourth-color),_0.8)_0,rgba(var(--fourth-color),_0)_50%)_no-repeat] [mix-blend-mode:var(--blending-value)]"
        />
        <div
          className="absolute w-[var(--size)] h-[var(--size)] top-[calc(50%-var(--size)/2)] left-[calc(50%-var(--size)/2)] [transform-origin:calc(50%-800px)_calc(50%+800px)] animate-fifth opacity-100 [background:radial-gradient(circle_at_center,rgba(var(--fifth-color),_0.8)_0,rgba(var(--fifth-color),_0)_50%)_no-repeat] [mix-blend-mode:var(--blending-value)]"
        />

        {interactive && (
          <div
            ref={interactiveRef}
            onMouseMove={handleMouseMove}
            className="absolute -top-1/2 -left-1/2 h-full w-full [background:radial-gradient(circle_at_center,rgba(var(--pointer-color),_0.8)_0,rgba(var(--pointer-color),_0)_50%)_no-repeat] [mix-blend-mode:var(--blending-value)] opacity-70"
          />
        )}
      </div>

      <div className={`relative z-10 ${className}`}>{children}</div>
    </div>
  )
}
