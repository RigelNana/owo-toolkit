import { Component, type ReactNode, type ErrorInfo } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen w-screen">
            <div className="bg-[#3B4252] border border-[#4C566A] rounded-2xl p-8 max-w-md flex flex-col items-center gap-4 text-center">
            <AlertTriangle size={48} className="text-[#BF616A]" />
            <h2 className="text-lg font-semibold text-[#ECEFF4]">
              出错了
            </h2>
            <p className="text-sm text-[#D8DEE9]">
              {this.state.error?.message ?? "发生了一个未知错误"}
            </p>
            <Button variant="accent" onClick={this.handleRetry}>
              <RefreshCw size={16} />
              重试
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
