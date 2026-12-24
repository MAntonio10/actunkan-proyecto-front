'use client'

import { useState, type ReactNode } from 'react'
import { MoreVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

/**
 * Menú de tres puntos que solo se abre con un toque completo.
 *
 * El disparador de Radix abre en `pointerdown`, es decir apenas el dedo toca la
 * pantalla: al deslizar una lista, apoyar el dedo sobre los puntos ya abría el
 * menú. Un `click` no llega si el gesto terminó siendo un desplazamiento.
 */
export function MenuAcciones({
  etiqueta,
  className,
  children,
}: {
  etiqueta: string
  className?: string
  children: ReactNode
}) {
  const [abierto, setAbierto] = useState(false)

  return (
    <DropdownMenu open={abierto} onOpenChange={setAbierto}>
      <DropdownMenuTrigger
        asChild
        onPointerDown={(e) => e.preventDefault()}
        onClick={() => setAbierto((previo) => !previo)}
      >
        <Button
          variant="ghost"
          size="icon"
          aria-label={etiqueta}
          className={`h-11 w-11 shrink-0 sm:h-8 sm:w-8 cursor-pointer ${className ?? ''}`}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
