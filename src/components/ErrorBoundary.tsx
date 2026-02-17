'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Html } from '@react-three/drei';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // Use Html to render error in canvas context if possible, or fallback
      return (
        <Html>
           <div style={{ color: 'red', background: 'white', padding: '10px' }}>
             <h1>Error in 3D Scene</h1>
             <pre>{this.state.error?.message}</pre>
           </div>
        </Html>
      );
    }

    return this.props.children;
  }
}
