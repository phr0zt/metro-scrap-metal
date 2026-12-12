import { useState, type ImgHTMLAttributes, type ReactNode } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  alt: string
  /** Rendered instead of the <img> if the file 404s or fails to decode. */
  fallback?: ReactNode
}

/**
 * An <img> that degrades gracefully. Generated imagery may not exist yet when
 * the site is built, so a failed load swaps in `fallback` (or nothing) instead
 * of the browser's broken-image icon. Sets `data-loaded` once decoded so CSS
 * can fade it in.
 */
export function Photo({ fallback = null, onError, onLoad, ...img }: Props) {
  const [state, setState] = useState<'pending' | 'loaded' | 'failed'>('pending')
  const [prevSrc, setPrevSrc] = useState(img.src)
  if (prevSrc !== img.src) {
    setPrevSrc(img.src)
    setState('pending')
  }
  if (state === 'failed') return <>{fallback}</>
  return (
    <img
      {...img}
      data-loaded={state === 'loaded' ? '' : undefined}
      onLoad={(e) => {
        setState('loaded')
        onLoad?.(e)
      }}
      onError={(e) => {
        setState('failed')
        onError?.(e)
      }}
    />
  )
}
