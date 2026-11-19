import { Component } from 'react';
import { ErrorState } from './ErrorState';

/**
 * Error boundaries must be class components (React has no hook equivalent).
 * Pass a changing `resetKey` (e.g. the route path) to clear the error on navigation.
 */
export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          className="my-10"
          title="This page crashed"
          message="An unexpected error occurred while rendering this page. Try again, or go back to the home page."
          onRetry={() => this.setState({ error: null })}
        />
      );
    }
    return this.props.children;
  }
}
