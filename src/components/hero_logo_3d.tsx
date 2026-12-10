'use client'

import { createElement, useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function HeroLogo3D() {
    const [viewerReady, setViewerReady] = useState(false)
    const [loaded, setLoaded] = useState(false)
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
        viewer.addEventListener('load', handleLoad)
        viewer.addEventListener('error', handleError)
        return () => {
            viewer.removeEventListener('load', handleLoad)
            viewer.removeEventListener('error', handleError)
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
        </div>
    )
}
