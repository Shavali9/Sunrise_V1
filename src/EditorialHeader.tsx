import { ArrowUpRight } from '@phosphor-icons/react'
import { useState } from 'react'
import { Link } from './router'
import { Logo } from './components/Logo'
import { cn } from './lib/cn'
import { MenuButton, mainNav, MobileMenu } from './shell'

export function EditorialHeader({ flush }: { flush?: boolean } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <header className={cn('on-dark absolute inset-x-0 z-40 text-white', flush ? 'top-0' : 'top-[44px]')}>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center gap-8 px-5 md:px-10">
        <Link to="/" aria-label="Sunrise Group of Hospitals, home" className="flex shrink-0 items-center"><Logo variant="white" className="h-11" /></Link>
        <nav aria-label="Main" className="ml-6 hidden items-center gap-7 lg:flex">
          {mainNav.slice(0, 5).map((n) => <Link key={n.to} to={n.to} className="whitespace-nowrap py-2 text-[15px] font-bold text-white/85 underline-offset-8 hover:text-white hover:underline">{n.label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link to="/book" className="hidden h-12 items-center gap-2 whitespace-nowrap border-b-2 border-sun px-1 font-bold hover:text-sun sm:flex">Book appointment <ArrowUpRight size={18} weight="bold" /></Link>
          <MenuButton onClick={() => setOpen(true)} className="text-white hover:bg-white/10" />
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} dark />
    </header>
  )
}
