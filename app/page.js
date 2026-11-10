
"use client";

import { useState } from "react";

const examples = [
  "My laptop connects to Wi-Fi but websites won't load.",
  "My computer is running extremely slowly.",
  "My printer is connected but won't print.",
  "My Bluetooth mouse randomly stopped working.",
  "My computer keeps overheating and shutting down."
];

export default function Home() {
  const [problem, setProblem] = useState("");
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);
  const [error, setError] = useState("");

  async function diagnoseProblem() {
    if (!problem.trim() || loading) return;

    setLoading(true);
    setDiagnosis(null);
    setError("");

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ problem })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Diagnosis failed.");
      }

      const classification =
        data.classification || {
          category: data.category || "General IT Support",
          severity: data.severity || "Not specified",
          confidence: data.confidence || 0
        };

      const solutions = Array.isArray(data.solutions)
        ? data.solutions
        : Array.isArray(data.toolsUsed)
          ? data.toolsUsed.find(
              item =>
                item.tool === "troubleshooting_guide" ||
                item.name === "troubleshooting_guide"
            )?.result || []
          : [];

      setDiagnosis({
        classification,
        explanation: data.explanation || "Your diagnosis is complete.",
        solutions,
        toolsUsed: data.toolsUsed || []
      });

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function resetDiagnosis() {
    setProblem("");
    setDiagnosis(null);
    setError("");
  }

  return (
    <main className="app">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #080d18;
          color: #e5edf9;
          font-family: Arial, Helvetica, sans-serif;
        }

        button, textarea {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        .app {
          min-height: 100vh;
          background:
            radial-gradient(ellipse at 50% -15%, #172c50 0%, transparent 48%),
            #080d18;
        }

        .navbar {
          min-height: 76px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #1d2a40;
          background: rgba(8, 13, 24, 0.88);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -0.7px;
        }

        .brand-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          color: white;
          background: linear-gradient(135deg, #3b82f6, #06b6d4);
          box-shadow: 0 5px 22px #2563eb40;
          font-size: 21px;
        }

        .brand span {
          color: #60a5fa;
        }

        .status {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #9aabc4;
          font-size: 13px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 12px #22c55e99;
        }

        .container {
          max-width: 1050px;
          margin: auto;
          padding: 65px 25px 60px;
        }

        .hero {
          text-align: center;
          margin-bottom: 42px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 13px;
          border: 1px solid #28456b;
          border-radius: 30px;
          background: #12233c;
          color: #7dd3fc;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .hero h1 {
          margin: 23px 0 14px;
          font-size: clamp(34px, 5vw, 53px);
          line-height: 1.13;
          letter-spacing: -2px;
          color: #f1f6ff;
        }

        .gradient-text {
          background: linear-gradient(90deg, #60a5fa, #22d3ee);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .hero p {
          max-width: 620px;
          margin: auto;
          color: #91a1ba;
          font-size: 16px;
          line-height: 1.8;
        }

        .main-card {
          background: linear-gradient(145deg, #111d30, #0d1728);
          border: 1px solid #253650;
          border-radius: 18px;
          padding: 30px;
          box-shadow: 0 25px 70px #00000035;
        }

        .section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          margin: 0;
          font-size: 18px;
          color: #eaf2ff;
        }

        .optional {
          color: #71839e;
          font-size: 12px;
        }

        .input-area {
          width: 100%;
          min-height: 155px;
          padding: 19px;
          resize: vertical;
          outline: none;
          border: 1px solid #30425e;
          border-radius: 12px;
          background: #091321;
          color: #e5edf9;
          font-size: 15px;
          line-height: 1.7;
          transition: border 0.2s, box-shadow 0.2s;
        }

        .input-area:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px #3b82f61c;
        }

        .input-area::placeholder {
          color: #64748b;
        }

        .examples {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 16px;
        }

        .example-btn {
          padding: 9px 12px;
          border: 1px solid #2a3a53;
          border-radius: 8px;
          background: #132139;
          color: #9eb3d0;
          font-size: 12px;
          transition: 0.2s;
        }

        .example-btn:hover {
          border-color: #3b82f6;
          color: #bfdbfe;
          background: #1a3152;
        }

        .submit-row {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 15px;
          margin-top: 24px;
        }

        .submit-btn {
          padding: 14px 23px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(110deg, #2563eb, #0891b2);
          color: white;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 6px 20px #2563eb35;
          transition: 0.2s;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 9px 26px #2563eb55;
        }

        .submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .loading-panel {
          margin-top: 28px;
          padding: 30px;
          text-align: center;
          background: #0a1728;
          border: 1px solid #28456b;
          border-radius: 12px;
        }

        .loader {
          width: 32px;
          height: 32px;
          margin: 0 auto 15px;
          border: 3px solid #263d5d;
          border-top-color: #38bdf8;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .loading-panel strong {
          color: #bfdbfe;
        }

        .loading-panel p {
          color: #8194af;
          font-size: 13px;
        }

        .error-panel {
          margin-top: 25px;
          padding: 18px;
          border: 1px solid #7f303b;
          border-radius: 10px;
          background: #351923;
          color: #fecaca;
          line-height: 1.6;
        }

        .results {
          margin-top: 35px;
          animation: appear 0.4s ease;
        }

        @keyframes appear {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .results-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .results-header h2 {
          margin: 0;
          font-size: 21px;
        }

        .complete-label {
          color: #4ade80;
          font-size: 12px;
          font-weight: 700;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 18px;
        }

        .summary-card {
          padding: 18px;
          border: 1px solid #2b3c56;
          border-radius: 12px;
          background: #0b1728;
          min-width: 0;
        }

        .summary-card small {
          display: block;
          margin-bottom: 10px;
          color: #8194af;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .summary-card strong {
          color: #bfdbfe;
          font-size: 15px;
          overflow-wrap: anywhere;
        }

        .severity {
          display: inline-flex;
          padding: 5px 10px;
          border-radius: 6px;
          background: #3b2b19;
          color: #fbbf24 !important;
          font-size: 13px !important;
        }

        .result-content {
          padding: 25px;
          border: 1px solid #293b56;
          border-radius: 12px;
          background: #0b1728;
        }

        .result-content h3 {
          margin: 0 0 18px;
          color: #7dd3fc;
          font-size: 18px;
        }

        .explanation {
          color: #c3d0e2;
          font-size: 14px;
          line-height: 1.8;
          margin: 0 0 22px;
        }

        .solutions-heading {
          color: #e0f2fe;
          font-size: 16px;
          margin: 22px 0 15px;
        }

        .solution-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .solution-item {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 14px;
          border: 1px solid #263a54;
          border-radius: 10px;
          background: #091522;
          color: #c3d0e2;
          font-size: 14px;
          line-height: 1.7;
        }

        .step-number {
          flex-shrink: 0;
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          border-radius: 7px;
          background: #19385b;
          color: #7dd3fc;
          font-size: 12px;
          font-weight: 700;
        }

        .no-solutions {
          color: #fbbf24;
          padding: 14px;
          border: 1px solid #59451e;
          border-radius: 9px;
          background: #241e12;
          font-size: 13px;
          line-height: 1.7;
        }

        .tools-panel {
          margin-top: 18px;
          padding: 20px;
          border: 1px solid #29445b;
          border-radius: 12px;
          background: #0c1c2b;
        }

        .tools-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }

        .tools-title strong {
          color: #86efac;
          font-size: 14px;
        }

        .tool-count {
          color: #8ca2bc;
          font-size: 12px;
        }

        .tool-item {
          margin-top: 10px;
          padding: 14px;
          border: 1px solid #263a4f;
          border-radius: 9px;
          background: #091522;
        }

        .tool-item summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: #bfdbfe;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .tool-item pre {
          margin: 15px 0 0;
          color: #a9bdd5;
          font-size: 12px;
          line-height: 1.7;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .tool-success {
          color: #4ade80;
          font-size: 11px;
        }

        .reset-row {
          display: flex;
          justify-content: flex-end;
          margin-top: 18px;
        }

        .reset-btn {
          padding: 9px 13px;
          border: 1px solid #344762;
          border-radius: 8px;
          background: transparent;
          color: #a9bdd5;
          font-size: 12px;
        }

        .reset-btn:hover {
          border-color: #60a5fa;
          color: white;
        }

        .footer {
          padding: 25px;
          border-top: 1px solid #1d2a40;
          text-align: center;
          color: #61738d;
          font-size: 12px;
        }

        @media (max-width: 650px) {
          .navbar {
            padding: 0 20px;
          }

          .container {
            padding: 42px 15px;
          }

          .hero h1 {
            letter-spacing: -1px;
          }

          .main-card {
            padding: 20px;
          }

          .summary-grid {
            grid-template-columns: 1fr;
          }

          .submit-row {
            align-items: stretch;
            flex-direction: column;
          }

          .submit-btn {
            width: 100%;
          }

          .results-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            FixIt <span>AI</span>
          </div>
        </div>

        <div className="status">
          <span className="status-dot" />
          System Online
        </div>
      </header>

      <div className="container">
        <section className="hero">
          <div className="eyebrow">
            ✦ INTELLIGENT IT SUPPORT
          </div>

          <h1>
            IT problems, meet your
            <br />
            <span className="gradient-text">
              intelligent solution.
            </span>
          </h1>

          <p>
            Your personal IT troubleshooting assistant.
            Describe an issue and let FixIt investigate,
            classify the problem, and build a step-by-step solution.
          </p>
        </section>

        <section className="main-card">
          <div className="section-heading">
            <h2>Describe Your IT Problem</h2>
            <span className="optional">Diagnostic Assistant</span>
          </div>

          <textarea
            className="input-area"
            value={problem}
            onChange={e => setProblem(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                diagnoseProblem();
              }
            }}
            placeholder="Tell FixIt what's going wrong. Include error messages, symptoms, or troubleshooting you've already tried..."
          />

          <div className="examples">
            {examples.map((example, index) => (
              <button
                key={index}
                className="example-btn"
                onClick={() => setProblem(example)}
                type="button"
              >
                + {example}
              </button>
            ))}
          </div>

          <div className="submit-row">
            <button
              className="submit-btn"
              onClick={diagnoseProblem}
              disabled={loading || !problem.trim()}
              type="button"
            >
              {loading ? "Analyzing..." : "Run Diagnosis →"}
            </button>
          </div>

          {loading && (
            <div className="loading-panel">
              <div className="loader" />
              <strong>FixIt is investigating...</strong>
              <p>
                Analyzing symptoms and generating troubleshooting steps.
              </p>
            </div>
          )}

          {error && (
            <div className="error-panel">
              <strong>Diagnosis Error</strong>
              <p>{error}</p>
            </div>
          )}

          {diagnosis && (
            <section className="results">
              <div className="results-header">
                <h2>Diagnosis Results</h2>
                <div className="complete-label">
                  ✓ ANALYSIS COMPLETE
                </div>
              </div>

              <div className="summary-grid">
                <div className="summary-card">
                  <small>Issue Category</small>
                  <strong>
                    {diagnosis.classification.category}
                  </strong>
                </div>

                <div className="summary-card">
                  <small>Severity Level</small>
                  <strong className="severity">
                    {diagnosis.classification.severity}
                  </strong>
                </div>

                <div className="summary-card">
                  <small>Confidence</small>
                  <strong>
                    {diagnosis.classification.confidence
                      ? `${diagnosis.classification.confidence}%`
                      : "Not specified"}
                  </strong>
                </div>
              </div>

              <div className="result-content">
                <h3>✦ Troubleshooting Report</h3>

                <p className="explanation">
                  {diagnosis.explanation}
                </p>

                <h4 className="solutions-heading">
                  Recommended Troubleshooting Steps
                </h4>

                {diagnosis.solutions.length > 0 ? (
                  <div className="solution-list">
                    {diagnosis.solutions.map((solution, index) => (
                      <div className="solution-item" key={index}>
                        <span className="step-number">
                          {index + 1}
                        </span>
                        <span>{solution}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-solutions">
                    No troubleshooting steps were returned. Please try
                    again or describe the issue in more detail.
                  </div>
                )}
              </div>

              {diagnosis.toolsUsed.length > 0 && (
                <div className="tools-panel">
                  <div className="tools-title">
                    <strong>⚙ Diagnostic Execution Log</strong>
                    <span className="tool-count">
                      {diagnosis.toolsUsed.length} tools executed
                    </span>
                  </div>

                  {diagnosis.toolsUsed.map((tool, index) => (
                    <details className="tool-item" key={index}>
                      <summary>
                        <span>
                          {tool.tool || tool.name || `Diagnostic Tool ${index + 1}`}
                        </span>
                        <span className="tool-success">
                          ✓ Executed
                        </span>
                      </summary>

                      <pre>
                        {JSON.stringify(
                          tool.result ?? tool,
                          null,
                          2
                        )}
                      </pre>
                    </details>
                  ))}
                </div>
              )}

              <div className="reset-row">
                <button
                  className="reset-btn"
                  onClick={resetDiagnosis}
                  type="button"
                >
                  ↻ Start New Diagnosis
                </button>
              </div>
            </section>
          )}
        </section>
      </div>

      <footer className="footer">
        FixIt AI © 2026 · IT Troubleshooting Assistant
      </footer>
    </main>
  );
}
