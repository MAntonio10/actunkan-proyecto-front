'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Dices, Eye, EyeOff, KeyRound } from 'lucide-react'
import { useAutenticacion } from '@/contexto/contexto_autenticacion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { api } from '@/lib/api'
import { generarContrasena, hayAzarSeguro } from '@/lib/generar_contrasena'
import type { UsuarioParaContrasena } from '@/tipos'

const LARGO_MINIMO = 6

/** Cambia la contraseña de cualquier usuario activo, incluida la propia, sin
 *  pasar por el código que llega al correo. */
export function CambioContrasena() {
  const { usuario, cerrarSesion } = useAutenticacion()
  const [usuarios, setUsuarios] = useState<UsuarioParaContrasena[] | null>(null)
  const [idUsuario, setIdUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [visible, setVisible] = useState(false)
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    api.configuracion
      .getUsuarios()
      .then(setUsuarios)
      .catch((err: unknown) => {
        setUsuarios([])
        toast.error('No se pudieron cargar los usuarios', {
          description: err instanceof Error ? err.message : undefined,
        })
      })
  }, [])

  const generar = () => {
    if (!hayAzarSeguro()) {
      toast.error('Este navegador no puede generar la contraseña', {
        description: 'Escríbala a mano.',
      })
      return
    }
    setContrasena(generarContrasena())
    setVisible(true)
  }

  const guardar = async (e: FormEvent) => {
    e.preventDefault()
    const elegido = usuarios?.find((u) => String(u.id) === idUsuario)
    if (!elegido) return
    const esPropia = elegido.id === usuario?.id

    const pregunta = esPropia
      ? '¿Cambiar su propia contraseña? Se cerrará su sesión y deberá entrar con la nueva.'
      : `¿Cambiar la contraseña de ${elegido.nombre}? Se cerrarán sus sesiones abiertas.`
    if (!window.confirm(pregunta)) return

    setGuardando(true)
    try {
      await api.configuracion.cambiarContrasena(elegido.id, contrasena)
      toast.success('Contraseña actualizada', {
        description: esPropia
          ? 'Inicie sesión con su nueva contraseña.'
          : `${elegido.nombre} ya puede entrar con la nueva contraseña.`,
      })
      if (esPropia) {
        cerrarSesion()
        return
      }
      setIdUsuario('')
      setContrasena('')
      setVisible(false)
    } catch (err: unknown) {
      toast.error('No se pudo cambiar la contraseña', {
        description: err instanceof Error ? err.message : undefined,
      })
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Card className="bg-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <KeyRound className="h-5 w-5 text-primary" />
          Cambiar contraseña
        </CardTitle>
        <CardDescription>
          Asigne una contraseña nueva a cualquier usuario activo, o a usted, sin usar el código por
          correo. Anótela antes de guardar: después no se puede consultar.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!usuarios ? (
          <div className="flex justify-center py-8">
            <Spinner className="h-6 w-6 text-primary" />
          </div>
        ) : (
          <form onSubmit={guardar} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="usuario-contrasena">Usuario</Label>
              <Select value={idUsuario} onValueChange={setIdUsuario}>
                <SelectTrigger id="usuario-contrasena" className="w-full">
                  <SelectValue placeholder="Seleccione un usuario" />
                </SelectTrigger>
                <SelectContent>
                  {usuarios.map((u) => (
                    <SelectItem key={u.id} value={String(u.id)}>
                      {u.nombre}
                      {u.id === usuario?.id ? ' (usted)' : ''} · {u.correo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="nueva-contrasena">Nueva contraseña</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={generar}
                  className="h-8 gap-1.5 px-2 text-xs text-primary hover:text-primary cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  Generar
                </Button>
              </div>
              <div className="relative">
                <Input
                  id="nueva-contrasena"
                  type={visible ? 'text' : 'password'}
                  autoComplete="new-password"
                  minLength={LARGO_MINIMO}
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                  className="pr-11"
                />
                <button
                  type="button"
                  onClick={() => setVisible((v) => !v)}
                  aria-label={visible ? 'Ocultar contraseña' : 'Ver contraseña'}
                  className="absolute right-0 top-0 flex h-full w-11 items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">Mínimo {LARGO_MINIMO} caracteres.</p>
            </div>

            <Button
              type="submit"
              disabled={!idUsuario || contrasena.length < LARGO_MINIMO || guardando}
              className="w-full sm:w-auto cursor-pointer"
            >
              {guardando && <Spinner className="mr-1.5 h-4 w-4" />}
              Cambiar contraseña
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
