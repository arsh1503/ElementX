import { Component } from "react";
import { AlertTriangle, RotateCcw } from "../../icons/index.jsx";

// Production-ready React Error Boundary to catch unexpected render errors gracefully.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: "100vh",
            background: "#0A0A1A",
            color: "#F5F3FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: 440,
              width: "100%",
              background: "#171532",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 16,
              padding: 28,
              textAlign: "center",
            }}
          >
            <AlertTriangle size={30} style={{ color: "#FF6B6B", margin: "0 auto 12px" }} />
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, marginBottom: 8 }}>
              Something went wrong
            </h1>
            <p style={{ color: "#ABA6D6", fontSize: 13, marginBottom: 20 }}>
              {this.state.error?.message || "An unexpected error occurred while rendering this view."}
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={this.handleReset}
                style={{
                  background: "#BB86FC",
                  color: "#0A0A1A",
                  borderRadius: 10,
                  padding: "10px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
                className="inline-flex items-center gap-1.5"
              >
                <RotateCcw size={14} /> Try again
              </button>
              <a
                href="/"
                style={{
                  border: "1px solid rgba(255,255,255,0.16)",
                  color: "#F5F3FF",
                  borderRadius: 10,
                  padding: "10px 16px",
                  fontSize: 13,
                }}
              >
                Go home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
