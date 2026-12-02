import raw from '../assets/logo.svg?raw'
import { cn } from '../lib/cn'

// Inline fills per path: <style> class rules would leak between the two inline copies.
const base = raw.replace(/<defs>[\s\S]*?<\/defs>/, '').replace(/id="[^"]*"|data-name="[^"]*"/g, '')
const colored = base.replace(/class="cls-1"/g, 'fill="#ffcb05"').replace(/class="cls-2"/g, 'fill="#faa61a"').replace(/class="cls-3"/g, 'fill="#008da2"')
const white = base.replace(/class="cls-\d"/g, 'fill="#ffffff"')

export function Logo({ variant = 'color', className }: { variant?: 'color' | 'white'; className?: string }) {
  return (
    <span
      role="img"
      aria-label="Sunrise Group of Hospitals"
      className={cn('inline-block [&>svg]:h-full [&>svg]:w-auto', className)}
      dangerouslySetInnerHTML={{ __html: variant === 'white' ? white : colored }}
    />
  )
}
