import { Component, type ErrorInfo, type ReactNode } from 'react'

/** Stops a failure in purely decorative content, such as the glyph wall, from blanking the whole site. */
export class DecorationErrorBoundary extends Component<{ children: ReactNode }, { hasFailed: boolean }> {
  state = { hasFailed: false }

  static getDerivedStateFromError() {
    return { hasFailed: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('A decorative component failed and was removed from the page:', error, errorInfo.componentStack)
  }

  render() {
    return this.state.hasFailed ? null : this.props.children
  }
}
