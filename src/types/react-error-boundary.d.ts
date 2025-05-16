declare module 'react-error-boundary' {
  import { Component, ReactNode } from 'react';

  interface ErrorBoundaryProps {
    fallback: ReactNode | ((props: { error: Error; resetErrorBoundary: () => void }) => ReactNode);
    onReset?: () => void;
    onError?: (error: Error, info: { componentStack: string }) => void;
    resetKeys?: any[];
    children?: ReactNode;
  }

  export class ErrorBoundary extends Component<ErrorBoundaryProps> {}
} 