import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary yakaladı:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <section className="not-found" style={{ minHeight: '60vh', padding: '120px 20px' }}>
          <p className="eyebrow">Beklenmedik Bir Durum Oluştu</p>
          <h1 className="display" style={{ fontSize: '38px' }}>
            Sayfa yüklenirken bir <em>aksaklık</em> yaşandı.
          </h1>
          <p style={{ maxWidth: '520px', margin: '0 auto 24px' }}>
            {this.state.error?.message || 'Geçici bir yükleme sorunu oluştu.'}
          </p>
          <button type="button" onClick={this.handleReset} className="btn btn--dark">
            Sayfayı Yenile
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
