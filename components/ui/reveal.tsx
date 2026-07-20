"use client"

import { cn } from "@/lib/utils"
import type React from "react"
import { useEffect, useRef, useState } from "react"

interface RevealProps {
    children: React.ReactNode
    className?: string
    /** Retraso de entrada en milisegundos para escalonar elementos */
    delay?: number
    /** Etiqueta del contenedor a renderizar */
    as?: "div" | "li" | "section" | "article"
}

export function Reveal({
    children,
    className,
    delay = 0,
    as: Tag = "div",
}: RevealProps) {
    const ref = useRef<HTMLElement | null>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const node = ref.current
        if (!node) return

        // Si el navegador no soporta IntersectionObserver, mostrar sin animación.
        if (typeof IntersectionObserver === "undefined") {
            setVisible(true)
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setVisible(true)
                        observer.unobserve(entry.target)
                    }
                }
            },
            { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    return (
        <Tag
            ref={ref as React.Ref<never>}
            className={cn("reveal", visible && "is-visible", className)}
            style={{ "--delay": `${delay}ms` } as React.CSSProperties}
        >
            {children}
        </Tag>
    )
}