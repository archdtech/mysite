import React, { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { AnimatedButton } from "@/components/ui/animated-button"

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const navigation = [
    { name: 'About', href: '/about' },
    { name: 'Experience', href: '/experience' },
    { name: 'Packages', href: '/packages' },
    { name: 'Projects', href: '/projects' },
    { name: 'Insights', href: '/insights' },
  ]

  const isActive = (path: string) => location.pathname === path

  const handleNavigation = (path: string) => {
    setIsOpen(false)
    navigate(path)
  }

  // Check if current route is UltIRO project page
  const isUltiroProject = location.pathname.includes('/projects/ultiro-branding');

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 to-black text-white">
      <header className="fixed w-full top-0 z-50 backdrop-blur-lg bg-purple-950/80 border-b border-purple-800/30">
        <nav className="container max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link 
            to="/" 
            className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text"
          >
            alaa
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <div className="flex flex-row space-x-8 text-sm font-medium">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-white transition hover:text-purple-400 dark:text-white"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <a 
              href="https://calendly.com/alaa-almallah/call" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <AnimatedButton 
                text="Let's Talk"
                variant="purple-border"
                className="!h-10 !w-32"
              />
            </a>
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-gray-200">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] sm:w-80 bg-purple-950 border-purple-800/30 p-0">
              <div className="flex flex-col p-6 h-full">
                <div className="flex flex-col space-y-6 flex-grow">
                  {navigation.map((item) => (
                    <div 
                      key={item.href}
                      onClick={() => handleNavigation(item.href)}
                      className={`text-lg font-medium transition-colors hover:text-purple-400 text-left cursor-pointer ${
                        isActive(item.href) ? 'text-purple-400' : 'text-gray-200'
                      }`}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
                <div className="pt-6">
                  <a 
                    href="https://calendly.com/alaa-almallah/call" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <AnimatedButton
                      text="Let's Talk"
                      variant="purple-border"
                    />
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </header>
      <main className={`pt-16 ${isUltiroProject ? 'ultiro-project-container' : ''} ${location.pathname === '/projects/eqiro-branding' ? 'eqiro-project-container' : ''}`}>
        {children}
      </main>
    </div>
  )
}

export default Layout