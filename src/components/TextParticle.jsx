import { useEffect, useRef, useState } from 'react'

export function TextParticle({
  text = 'ReClaim SG',
  fontSize = 100,
  fontFamily = 'Inter, system-ui, sans-serif',
  particleSize = 1.5,
  particleColor = '#4FD1C5',
  particleDensity = 6,
  className = '',
}) {
  const canvasRef = useRef(null)
  const [particles, setParticles] = useState([])
  const [mouse, setMouse] = useState({ x: null, y: null })
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const initText = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.font = `bold ${fontSize}px ${fontFamily}`
      ctx.fillStyle = 'black'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const x = canvas.width / 2
      const y = canvas.height / 2
      ctx.fillText(text, x, y)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const newParticles = []
      for (let iy = 0; iy < imageData.height; iy += particleDensity) {
        for (let ix = 0; ix < imageData.width; ix += particleDensity) {
          const i = (iy * imageData.width + ix) * 4
          const alpha = imageData.data[i + 3]
          if (alpha > 128) {
            newParticles.push({
              x: ix,
              y: iy,
              size: particleSize,
              baseX: ix,
              baseY: iy,
              color: particleColor,
            })
          }
        }
      }
      setParticles(newParticles)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }

    const handleResize = () => initText()
    window.addEventListener('resize', handleResize)
    handleResize()
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [text, fontSize, fontFamily, particleSize, particleColor, particleDensity])

  useEffect(() => {
    if (particles.length === 0) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        let dx = 0
        let dy = 0
        if (mouse.x != null && mouse.y != null) {
          const dist = Math.hypot(mouse.x - p.x, mouse.y - p.y)
          if (dist < 120) {
            dx = ((mouse.x - p.x) / dist) * 2
            dy = ((mouse.y - p.y) / dist) * 2
          }
        }
        p.x += dx + (p.baseX - p.x) * 0.05
        p.y += dy + (p.baseY - p.y) * 0.05
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      })
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [particles, mouse])

  const onMouseMove = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }
  const onMouseLeave = () => setMouse({ x: null, y: null })

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full cursor-default ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    />
  )
}
