import { useState, useRef, useEffect } from "react";
import { CURRICULA_BY_SPECIALIZATION } from "./dummyCourses";
import "./App.css";

const API_BASE = "http://localhost:5000";

const SPECIALIZATIONS = [
  "1. The whole curriculum of Information Technology",
  "Software Engineering: Mobile Development",
  "Smart IoT Systems: Embedded IoT Devices",
  "Software Engineering: Machine Learning",
];

function StatusIcon({ status }) {
  if (status === "done") {
    return <span className="badge badge-done" title="Completed">✓</span>;
  }
  if (status === "ongoing") {
    return <span className="badge badge-ongoing" title="Ongoing">◎</span>;
  }
  return <span className="badge badge-planned" title="Planned">◷</span>;
}

export default function App() {
  const [specialization, setSpecialization] = useState(SPECIALIZATIONS[3]);
  const [specMenuOpen, setSpecMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState({});
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const sections = CURRICULA_BY_SPECIALIZATION[specialization] || [];
  const totalCredits = sections.reduce(
    (sum, sec) => sum + sec.courses.reduce((s, c) => s + c.credits, 0),
    0
  );

  const allCourses = sections.flatMap((sec) => sec.courses);
  const completedCourses = allCourses
    .filter((c) => c.status === "done")
    .map((c) => c.name);
  const ongoingCourses = [
    ...allCourses.filter((c) => c.status === "ongoing").map((c) => c.name),
    ...enrolledCourses,
  ];

  // AI Chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm your Metropolia PSP Assistant. Ask me about upcoming courses for your specialization, study load balance, or scheduling.",
    },
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatOpen]);

  const toggleSection = (id) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const updatedMessages = [...messages, { role: "user", content: text }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialization,
          pspSummary: `Average: 4.6, Credits completed: 68, Planned: ${totalCredits} / 240 credits`,
          completedCourses,
          ongoingCourses,
          messages: updatedMessages,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          enrollProposal: data.enrollProposal,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Error: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const confirmEnrollment = async (proposal, msgIndex) => {
    try {
      const res = await fetch(`${API_BASE}/api/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(proposal),
      });
      if (!res.ok) throw new Error("Enrollment failed");

      setEnrolledCourses((prev) =>
        prev.includes(proposal.name) ? prev : [...prev, proposal.name]
      );

      setMessages((prev) => [
        ...prev.map((m, i) => (i === msgIndex ? { ...m, enrolled: true } : m)),
        {
          role: "assistant",
          content: `✅ Enrolled in ${proposal.name} (${proposal.code}). Your PSP status has been updated to Ongoing.`,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Error: ${err.message}` },
      ]);
    }
  };

  return (
    <div className="psp-page">
      {/* Top Header */}
      <header className="psp-header">
        <div>
          <div className="meta-line">
            <strong>Groups: TXL26K1</strong>, EB2026, EIEU-ETA26K1, TXL26K1-B
          </div>
          <div className="meta-line">
            <strong>Version of the PSP: 1 (DRAFT)</strong>
          </div>
        </div>

        {/* Specialization Dropdown */}
        <div className="spec-dropdown">
          <button
            type="button"
            className="spec-trigger"
            onClick={() => setSpecMenuOpen((prev) => !prev)}
          >
            <span>Select specialization</span>
            <span className="caret">▾</span>
          </button>

          {specMenuOpen && (
            <ul className="spec-menu">
              {SPECIALIZATIONS.map((item) => (
                <li
                  key={item}
                  className={item === specialization ? "active" : ""}
                  onClick={() => {
                    setSpecialization(item);
                    setSpecMenuOpen(false);
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      {/* Simplified Tabs */}
      <nav className="psp-tabs">
        <button className="tab active">Inspection</button>
        <button className="tab">Selecting studies</button>
        <button className="tab">Scheduling</button>
        <button className="tab">Enrollments</button>
      </nav>

      {/* Stats Row */}
      <section className="psp-stats">
        <div>
          <div><strong>Average:</strong> 4,6</div>
          <div><strong>Credits completed:</strong> 68</div>
        </div>
        <div className="selected-spec-pill">
          Specialization: <strong>{specialization}</strong>
        </div>
      </section>

      {/* Draft Summary Bar */}
      <div className="draft-bar">
        <div className="draft-label">
          <span className="draft-icon">◐</span>
          <strong>DRAFT</strong>
        </div>
        <div className="credits-total">{totalCredits} / 240 credits</div>
      </div>

      {/* Course Sections */}
      <main className="psp-sections">
        {sections.map((sec) => {
          const isCollapsed = !!collapsed[sec.id];
          return (
            <div key={sec.id} className="course-group">
              <button
                type="button"
                className="group-header"
                onClick={() => toggleSection(sec.id)}
              >
                <span className="group-title">
                  <span className="chevron">{isCollapsed ? "›" : "⌄"}</span>
                  {sec.title}
                </span>
                <span className="group-credits">{sec.creditsLabel}</span>
              </button>

              {!isCollapsed && (
                <div className="group-body">
                  {sec.subtitle && (
                    <div className="subgroup-row">
                      <span>⌄ {sec.subtitle}</span>
                      <span>{sec.creditsLabel}</span>
                    </div>
                  )}

                  {sec.courses.map((course) => (
                    <div key={course.name} className="course-row">
                      <div className="course-left">
                        <span className="badge badge-mandatory" title="Mandatory">*</span>
                        <StatusIcon
                          status={
                            enrolledCourses.includes(course.name)
                              ? "ongoing"
                              : course.status
                          }
                        />
                        <span className="course-name">{course.name}</span>
                      </div>
                      <div className="course-right">
                        <span className="course-credits">{course.credits} credits</span>
                        <span className="course-grade">{course.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </main>

      {/* Floating AI Chat Button (Bottom-Right) */}
      <button
        type="button"
        className="ai-fab"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label="Open AI Study Assistant"
      >
        {chatOpen ? "✕" : "AI"}
      </button>

      {/* AI Chat Drawer */}
      {chatOpen && (
        <aside className="ai-chat-panel">
          <div className="ai-chat-header">
            <div>
              <strong>Metropolia PSP AI</strong>
              <div className="ai-chat-sub">{specialization}</div>
            </div>
            <button
              type="button"
              className="ai-close-btn"
              onClick={() => setChatOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-bubble ${msg.role}`}>
                <div>{msg.content}</div>
                {msg.enrollProposal && (
                  <button
                    type="button"
                    className="confirm-enroll-btn"
                    disabled={msg.enrolled}
                    onClick={() => confirmEnrollment(msg.enrollProposal, idx)}
                  >
                    {msg.enrolled
                      ? `✓ Enrolled (${msg.enrollProposal.code})`
                      : `Confirm Enrollment: ${msg.enrollProposal.code}`}
                  </button>
                )}
              </div>
            ))}
            {loading && <div className="chat-bubble assistant">Thinking...</div>}
            <div ref={chatEndRef} />
          </div>

          <form className="ai-chat-input" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask about courses, overlaps, study load..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}