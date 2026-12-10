'use client'

import { useEffect, useRef, useState } from 'react'

export default function BrandCursor() {
    const [enabled, setEnabled] = useState(false)
    const cursorRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        setEnabled(window.matchMedia('(pointer: fine)').matches)
    }, [])

    useEffect(() => {
        if (!enabled) return
        const cursor = cursorRef.current
        if (!cursor) return

        document.documentElement.classList.add('brand-cursor-active')
        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return
            const target = event.target instanceof Element ? event.target : null
            const isText = !!target?.closest('input, textarea, [contenteditable="true"]')
            cursor.style.display = isText ? 'none' : 'block'
            cursor.style.left = `${event.clientX}px`
            cursor.style.top = `${event.clientY}px`
            cursor.classList.toggle('brand-cursor-hover', !!target?.closest('a, button, [role="button"]'))
        }
        const onDown = () => cursor.classList.add('brand-cursor-pressed')
        const onUp = () => cursor.classList.remove('brand-cursor-pressed')
        const onLeave = (event: MouseEvent) => {
            if (!event.relatedTarget) cursor.style.display = 'none'
        }

        document.addEventListener('pointermove', onMove)
        document.addEventListener('pointerdown', onDown)
        document.addEventListener('pointerup', onUp)
        window.addEventListener('mouseout', onLeave)
        return () => {
            document.documentElement.classList.remove('brand-cursor-active')
            document.removeEventListener('pointermove', onMove)
            document.removeEventListener('pointerdown', onDown)
            document.removeEventListener('pointerup', onUp)
            window.removeEventListener('mouseout', onLeave)
        }
    }, [enabled])

    return enabled ? <div ref={cursorRef} aria-hidden="true" className="brand-cursor-icon" /> : null
}
