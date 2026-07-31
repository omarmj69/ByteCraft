'use client'

import { useRouter } from 'next/navigation'
import { usePathname } from 'next/navigation'
import { Button } from './ui/button'
import { Globe } from 'lucide-react'
import { useEffect, useState } from 'react'

export function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const switchLanguage = (locale: string) => {
    if (!mounted) return
    // Remove current locale from pathname
    const newPathname = pathname.replace(/^\/(en|ar)/, '') || '/'
    router.push(`/${locale}${newPathname}`)
    router.refresh()
  }

  // Get current locale from pathname
  const currentLocale = pathname.startsWith('/ar') ? 'ar' : 'en'

  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <Globe className="h-4 w-4" />
        <Button
          variant="ghost"
          size="sm"
          className="text-sm"
          disabled
        >
          EN
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-sm"
          disabled
        >
          AR
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4" />
      <Button
        variant="ghost"
        size="sm"
        onClick={() => switchLanguage('en')}
        className={`text-sm ${currentLocale === 'en' ? 'bg-secondary' : ''}`}
      >
        EN
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => switchLanguage('ar')}
        className={`text-sm ${currentLocale === 'ar' ? 'bg-secondary' : ''}`}
      >
        AR
      </Button>
    </div>
  )
}