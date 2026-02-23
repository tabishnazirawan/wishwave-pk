// ============================================================
// WishWave.pk — Error Boundary Component
// Unexpected errors ko gracefully handle karo
// ============================================================

'use client'

import { Component, ReactNode } from 'react'

interface Props { children: ReactNode; fallback?: ReactNode }
interface State { hasError: boolean; error?: Error }

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error) {
    console.error('WishWave Error:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="error-boundary">
          <div className="error-icon">⚠️</div>
          <h2>Kuch gadbad ho gayi</h2>
          <p>Page reload karo ya wapas jao</p>
          <button onClick={() => this.setState({ hasError: false })} className="btn-primary">
            Retry karo
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
