import { AlertOctagon, RotateCcw } from 'lucide-react'
import { Component, type ReactNode } from 'react'
import { useStore } from '@/lib/store'
import { Button, Glass } from './ui'

interface Props { children: ReactNode; resetKey?: string }
interface State { error: Error | null }

/** Shows the error and a recovery path instead of unmounting the page to a blank screen. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: { componentStack?: string | null }) {
    console.error('Page crashed:', error, info.componentStack)
  }

  componentDidUpdate(prev: Props) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <Glass className="mx-auto max-w-xl p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-rose-500/12 text-rose-500"><AlertOctagon size={26} /></div>
        <h2 className="mt-4 text-lg font-bold">This page couldn't load</h2>
        <p className="mt-1 text-sm text-muted">Something in the saved demo data doesn't match what this page expects.</p>
        <pre className="mt-4 max-h-32 overflow-auto rounded-xl bg-black/5 p-3 text-left font-mono text-xs dark:bg-white/5">{this.state.error.message}</pre>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button variant="soft" onClick={() => this.setState({ error: null })}>Try again</Button>
          <Button icon={<RotateCcw size={16} />} onClick={() => { useStore.getState().resetDemo(); this.setState({ error: null }) }}>Reset demo data</Button>
        </div>
      </Glass>
    )
  }
}
