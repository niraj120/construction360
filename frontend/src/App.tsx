import { ShieldOff } from 'lucide-react'
import type { ReactNode } from 'react'
import { BrowserRouter, HashRouter, Link, MemoryRouter, Route, Routes } from 'react-router-dom'

// memory: claude.ai share page (can't use URL paths) · hash: GitHub Pages (static host, #/page URLs survive refresh)
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter
import { Layout } from '@/components/Layout'
import { Toaster } from '@/components/Toast'
import { Button, EmptyState, Glass } from '@/components/ui'
import { useCan } from '@/lib/store'
import type { Permission } from '@/lib/types'
import Admin from '@/pages/Admin'
import Approvals from '@/pages/Approvals'
import Dashboard from '@/pages/Dashboard'
import Documents from '@/pages/Documents'
import Experts from '@/pages/Experts'
import FormBuilder from '@/pages/FormBuilder'
import Forms from '@/pages/Forms'
import Inspections from '@/pages/Inspections'
import Training from '@/pages/Training'
import VisitRunner from '@/pages/VisitRunner'

const Guard = ({ any, children }: { any: Permission[]; children: ReactNode }) => {
  const a = useCan(any[0])
  const b = useCan(any[1] ?? any[0])
  if (a || b) return <>{children}</>
  return (
    <Glass>
      <EmptyState icon={<ShieldOff size={24} />} title="You don't have access to this page" body="Ask the Department Head to update your role if you need it." action={<Link to="/"><Button variant="soft">Go to dashboard</Button></Link>} />
    </Glass>
  )
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="inspections" element={<Inspections />} />
          <Route path="inspections/:id" element={<VisitRunner />} />
          <Route path="approvals" element={<Guard any={['visits.approve', 'content.approve']}><Approvals /></Guard>} />
          <Route path="forms" element={<Guard any={['forms.manage']}><Forms /></Guard>} />
          <Route path="forms/:id" element={<Guard any={['forms.manage']}><FormBuilder /></Guard>} />
          <Route path="docs/:slug" element={<Documents />} />
          <Route path="training" element={<Training />} />
          <Route path="experts" element={<Experts />} />
          <Route path="admin" element={<Guard any={['admin.manage']}><Admin /></Guard>} />
          <Route path="*" element={<Glass><EmptyState icon={<ShieldOff size={24} />} title="Page not found" action={<Link to="/"><Button variant="soft">Go to dashboard</Button></Link>} /></Glass>} />
        </Route>
      </Routes>
      <Toaster />
    </Router>
  )
}
