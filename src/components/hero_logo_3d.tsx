'use client'

import { createElement, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import TranslatedText from '@/components/translated_text'

export default function HeroLogo3D() {
    const [viewerReady, setViewerReady] = useState(false)
    const [loaded, setLoaded] = useState(false)
    const [interacted, setInteracted] = useState(false)
    const viewerRef = useRef<HTMLElement | null>(null)

    useEffect(() => {
        let mounted = true
        import('@google/model-viewer')
            .then(() => { if (mounted) setViewerReady(true) })
            .catch(() => { /* Keep the existing logo as a fallback. */ })
        return () => { mounted = false }
    }, [])

    useEffect(() => {
        const viewer = viewerRef.current
        if (!viewer) return
        const handleLoad = () => {
            const modelViewer = viewer as HTMLElement & {
                getCameraOrbit: () => { radius: number }
                minCameraOrbit: string
                maxCameraOrbit: string
            }
            const radius = modelViewer.getCameraOrbit().radius
            modelViewer.minCameraOrbit = `auto auto ${radius}m`
            modelViewer.maxCameraOrbit = `auto auto ${radius * 2}m`
            setLoaded(true)
        }
        const handleError = () => setLoaded(false)
        const handleCameraChange = (event: Event) => {
            if ((event as CustomEvent<{ source: string }>).detail?.source === 'user-interaction') {
                setInteracted(true)
            }
        }
        const handlePointerDown = () => setInteracted(true)
        viewer.addEventListener('load', handleLoad)
        viewer.addEventListener('error', handleError)
        viewer.addEventListener('camera-change', handleCameraChange)
        viewer.addEventListener('pointerdown', handlePointerDown)
        return () => {
            viewer.removeEventListener('load', handleLoad)
            viewer.removeEventListener('error', handleError)
            viewer.removeEventListener('camera-change', handleCameraChange)
            viewer.removeEventListener('pointerdown', handlePointerDown)
        }
    }, [viewerReady])

    return (
        <div className="relative aspect-square w-full max-w-[720px]">
            {viewerReady && createElement('model-viewer', {
                ref: viewerRef,
                src: '/models/hankookji-logo.glb',
                alt: '마우스나 손가락으로 돌려볼 수 있는 한국지 3D 로고',
                'camera-controls': '',
                'disable-pan': '',
                'touch-action': 'pan-y',
                'interaction-prompt': 'none',
                'camera-orbit': '0deg 90deg 110%',
                'field-of-view': '30deg',
                'min-field-of-view': '30deg',
                'max-field-of-view': '30deg',
                'shadow-intensity': '0.7',
                class: loaded && !interacted ? 'logo-gesture-demo' : '',
                style: { width: '100%', height: '100%', background: 'transparent' },
            })}
            {!loaded && (
                <Image
                    src="/image/hangukji/logo.png"
                    alt="한국지 로고"
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="pointer-events-none object-contain drop-shadow-[0_14px_0_rgba(0,0,0,0.24)] md:drop-shadow-[0_18px_0_rgba(0,0,0,0.28)]"
                    priority
                />
            )}
            {loaded && !interacted && (
                <div aria-hidden="true" className="logo-gesture-callout pointer-events-none absolute bottom-[17%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#b7ff2a]/80 bg-[#07111f]/95 px-5 py-2.5 text-sm font-bold text-white shadow-lg backdrop-blur-sm sm:bottom-[22%] sm:text-base">
                    <span className="logo-gesture-arrow text-lg leading-none text-[#b7ff2a]">↔</span>
                    <TranslatedText ko="로고를 움직여보세요" en="Move the logo" ja="ロゴを動かしてみよう" />
                </div>
            )}
        </div>
    )
}
