import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CelebrationBurst } from '../common/CelebrationBurst'
import { ToastContainer } from '../common/ToastContainer'
import { BoardModal } from '../board/BoardModal'
import { Header } from './Header'
import { MobileNavigation } from './MobileNavigation'
import { Sidebar } from './Sidebar'

const PAGE_META = [
  {
    match: (path) => path === '/',
    title: 'Overview',
    subtitle: 'Welcome back! Ready to make something lovely today? 🌷',
  },
  {
    match: (path) => path.startsWith('/boards'),
    title: 'My Boards',
    subtitle: 'Organize ideas, sprints, and little wins together.',
  },
  {
    match: (path) => path.startsWith('/my-tasks'),
    title: 'My Tasks',
    subtitle: 'Everything assigned to you across your workspace.',
  },
  {
    match: (path) => path.startsWith('/favorites'),
    title: 'Favorite Boards',
    subtitle: 'Quick access to the boards you love most.',
  },
  {
    match: (path) => path.startsWith('/settings'),
    title: 'Settings',
    subtitle: 'Customize your cozy theme, team, and labels.',
  },
]

export function AppLayout({ children }) {
  const location = useLocation()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [createBoardOpen, setCreateBoardOpen] = useState(false)

  const meta =
    PAGE_META.find((item) => item.match(location.pathname)) || {
      title: 'CozyBoard',
      subtitle: 'A little workspace for big ideas.',
    }

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-app)] text-[var(--text-primary)]">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        onOpenCreateBoard={() => setCreateBoardOpen(true)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />
        <main className="flex-1 min-w-0 px-4 sm:px-6 py-5">{children}</main>
      </div>

      <MobileNavigation />
      <ToastContainer />
      <CelebrationBurst />

      <BoardModal
        isOpen={createBoardOpen}
        onClose={() => setCreateBoardOpen(false)}
      />
    </div>
  )
}
