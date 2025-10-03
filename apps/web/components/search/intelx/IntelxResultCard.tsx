"use client";
import { useState } from 'react'
import { Button } from '@workspace/ui/components/button'
import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card'
import { Badge } from '@workspace/ui/components/badge'
import { Separator } from '@workspace/ui/components/separator'
import { ScrollArea } from '@workspace/ui/components/scroll-area'
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription } from '@workspace/ui/components/alert-dialog'
import { CalendarClock, Layers, Eye } from 'lucide-react'

export type IntelxResult = {
  id: string
  createdAt: string
  tags?: string[]
  category?: string
  shortPreview?: string[]  // líneas simuladas (rojas en el screenshot)
  raw?: string             // cuerpo completo
}

// Placeholder util para formatear fecha
function formatDate(iso: string) {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleString()
}

export function IntelxResultCard({ result }: { result: IntelxResult }) {
  const [open, setOpen] = useState(false)

  return (
    <Card className='bg-card/60 border-border/50 backdrop-blur-sm shadow-sm overflow-hidden'>
      <CardHeader className='space-y-2 pb-3'>
        <div className='flex items-start justify-between gap-4 flex-wrap'>
          <CardTitle className='text-sm font-medium font-mono truncate'>
            <span className='text-muted-foreground'>Result</span>{' '}
            <span className='text-foreground'>#{result.id}</span>
          </CardTitle>
          <div className='flex items-center gap-2 text-[10px] font-medium'>
            <Badge variant='outline' className='gap-1 px-2 py-0.5'>
              <Layers className='h-3 w-3'/> {result.category ?? 'Logs'}
            </Badge>
            <Badge variant='secondary' className='bg-emerald-500/90 text-white px-2 py-0.5'>Live</Badge>
          </div>
        </div>
        <div className='flex items-center text-xs text-muted-foreground gap-1'>
          <CalendarClock className='h-3 w-3' /> {formatDate(result.createdAt)}
        </div>
      </CardHeader>
      <CardContent className='pt-0'>
        <div className='flex items-start justify-between mb-3 gap-4 flex-wrap'>
          <Button size='sm' variant='ghost' onClick={() => setOpen(true)} className='h-7 text-xs gap-1 px-2'>
            <Eye className='h-3 w-3'/> View full data
          </Button>
          <div className='flex gap-1 flex-wrap'>
            {(result.tags ?? []).slice(0,4).map(t => (
              <Badge key={t} variant='outline' className='text-[10px] tracking-wide'>{t}</Badge>
            ))}
          </div>
        </div>
        <div className='border rounded-md p-3 relative bg-background/40'>
          <div className='space-y-1 font-mono text-[10px] leading-tight'>
            {(result.shortPreview ?? []).map((_, idx) => (
              <div
                key={idx}
                className='rounded-sm h-2.5 bg-gradient-to-r from-purple-500/70 via-purple-400/60 to-purple-300/50 dark:from-purple-600/50 dark:via-purple-500/40 dark:to-purple-400/30'
                style={{width: `${92 - (idx*8)}%`}}
                aria-hidden='true'
              />
            ))}
            {(!result.shortPreview || result.shortPreview.length === 0) && (
              <div className='text-muted-foreground text-xs'>No preview available.</div>
            )}
          </div>
        </div>
      </CardContent>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className='max-w-3xl h-[70vh] flex flex-col'>
          <AlertDialogHeader>
            <AlertDialogTitle className='font-mono text-sm'>Full Data • {result.id}</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className='text-xs text-muted-foreground flex gap-2 flex-wrap'>
                <span>{result.category}</span>
                <Separator orientation='vertical' className='h-3' />
                <span>{formatDate(result.createdAt)}</span>
                {result.tags && result.tags.length > 0 && (
                  <span className='flex gap-1 items-center flex-wrap'>
                    {result.tags.map(tag => <Badge key={tag} variant='outline' className='text-[10px]'>{tag}</Badge>)}
                  </span>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className='flex-1 border rounded-md bg-background/60 overflow-hidden'>
            <ScrollArea className='h-full w-full p-4'>
              <pre className='text-xs whitespace-pre-wrap break-words font-mono'>
                {result.raw ?? 'No raw data provided.'}
              </pre>
            </ScrollArea>
          </div>
          <div className='flex justify-end pt-3'>
            <Button variant='outline' size='sm' onClick={() => setOpen(false)}>Close</Button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

// Contenedor para múltiples resultados simulados
function generateMockResults(count: number): IntelxResult[] {
  const categories = ['Leaks / Log', 'Paste', 'Darknet', 'WHOIS', 'Public Leak']
  const tagPool = ['text', 'log', 'sample', 'hash', 'email', 'ip', 'dump', 'raw']
  return Array.from({ length: count }).map((_, idx) => {
    const id = crypto.randomUUID()
    const createdAt = new Date(Date.now() - idx * 1000 * 60 * 12).toISOString()
    const category = categories[idx % categories.length]
    const tags = tagPool.slice(idx % (tagPool.length - 3), (idx % (tagPool.length - 3)) + 3)
    const lines = 3 + (idx % 4)
    return {
      id,
      createdAt,
      category,
      tags,
      shortPreview: Array.from({ length: lines }).map(() => 'preview'),
      raw: `Mock raw data for result ${idx + 1} (category: ${category}).\n` +
        Array.from({ length: 10 + (idx % 5) }).map((l, i) => `Line ${i + 1} lorem ipsum dolor sit amet ${id.slice(0, 8)}`).join('\n'),
    } satisfies IntelxResult
  })
}

export function IntelxResultsList({ count = 10 }: { count?: number }) {
  const mock = generateMockResults(count)
  return (
    <div className='mt-6 space-y-4'>
      {mock.map(r => <IntelxResultCard key={r.id} result={r} />)}
    </div>
  )
}
