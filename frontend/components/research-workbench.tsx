"use client";

import type { CSSProperties, FormEvent, ReactNode } from "react";
import { useState } from "react";

type AnalysisResponse = {
  task_type: string;
  summary: string;
  key_points: string[];
  risks: string[];
  follow_ups: string[];
  evidence: Array<{ quote: string; reason: string }>;
  plan: { steps: string[] };
};

const initialForm = {
  title: "某AI算力公司关于签订重大销售合同的公告",
  company: "示例公司",
  docType: "公告",
  content:
    "公司近日与某头部客户签订重大销售合同，合同金额预计对未来年度经营业绩产生积极影响。公告同时提示，合同履行过程中可能受到宏观环境、供应链波动及项目验收节奏影响，存在一定不确定性。公司将根据合同进展履行后续信息披露义务。",
};

export function ResearchWorkbench() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: form.title,
          company: form.company,
          doc_type: form.docType,
          content: form.content,
        }),
      });

      if (!response.ok) {
        throw new Error("分析请求失败");
      }

      const data = (await response.json()) as AnalysisResponse;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "系统发生未知错误");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: "32px 24px 40px" }}>
      <section
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          display: "grid",
          gap: 24,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.78)",
            border: "1px solid var(--line)",
            borderRadius: 24,
            padding: 28,
            backdropFilter: "blur(8px)",
            boxShadow: "0 20px 60px rgba(31,41,55,0.08)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
            <div>
              <div style={{ color: "var(--accent)", fontWeight: 700, letterSpacing: 1 }}>A-SHARE RESEARCH AGENT</div>
              <h1 style={{ margin: "10px 0 12px", fontSize: 34 }}>A股投研分析智能体工作台</h1>
              <p style={{ margin: 0, maxWidth: 760, color: "var(--muted)", lineHeight: 1.7 }}>
                当前版本聚焦 AI 行业上市公司的公告解读、财报摘要与事件研究快报。系统先完成任务路由与规划，再输出证据化结论。
              </p>
            </div>
            <div
              style={{
                alignSelf: "start",
                background: "var(--accent-soft)",
                color: "var(--accent)",
                padding: "10px 14px",
                borderRadius: 999,
                fontWeight: 700,
              }}
            >
              V1 架构原型
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(320px, 460px) minmax(0, 1fr)",
            gap: 24,
            alignItems: "start",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              background: "var(--panel)",
              borderRadius: 24,
              border: "1px solid var(--line)",
              padding: 24,
              boxShadow: "0 16px 40px rgba(31,41,55,0.06)",
            }}
          >
            <h2 style={{ marginTop: 0, fontSize: 22 }}>研究输入区</h2>
            <div style={{ display: "grid", gap: 14 }}>
              <label>
                <div style={{ marginBottom: 6, fontWeight: 700 }}>文档标题</div>
                <input
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  style={fieldStyle}
                />
              </label>
              <label>
                <div style={{ marginBottom: 6, fontWeight: 700 }}>公司名称</div>
                <input
                  value={form.company}
                  onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                  style={fieldStyle}
                />
              </label>
              <label>
                <div style={{ marginBottom: 6, fontWeight: 700 }}>文档类型</div>
                <select
                  value={form.docType}
                  onChange={(e) => setForm((prev) => ({ ...prev, docType: e.target.value }))}
                  style={fieldStyle}
                >
                  <option value="公告">公告</option>
                  <option value="财报">财报</option>
                  <option value="事件快报">事件快报</option>
                </select>
              </label>
              <label>
                <div style={{ marginBottom: 6, fontWeight: 700 }}>文档正文</div>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                  style={{ ...fieldStyle, minHeight: 220, resize: "vertical" }}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 18,
                width: "100%",
                border: 0,
                borderRadius: 16,
                background: "linear-gradient(135deg, #0f766e, #155e75)",
                color: "#fff",
                padding: "14px 18px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "正在分析..." : "启动投研分析"}
            </button>

            {error ? (
              <div
                style={{
                  marginTop: 14,
                  background: "#fef2f2",
                  color: "#b91c1c",
                  padding: "12px 14px",
                  borderRadius: 14,
                  border: "1px solid #fecaca",
                }}
              >
                {error}
              </div>
            ) : null}
          </form>

          <section
            style={{
              display: "grid",
              gap: 18,
            }}
          >
            <Panel title="架构链路">
              <TagRow
                items={[
                  "接入层",
                  "理解与路由层",
                  "规划层",
                  "能力层",
                  "上下文层",
                  "模型层",
                  "执行控制层",
                  "存储检索层",
                  "观测评估层",
                  "安全权限层",
                ]}
              />
            </Panel>

            <Panel title="分析结果">
              {result ? (
                <div style={{ display: "grid", gap: 18 }}>
                  <Block title="摘要">
                    <p style={{ margin: 0, lineHeight: 1.7 }}>{result.summary}</p>
                  </Block>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <Block title="关键要点">
                      <SimpleList items={result.key_points} />
                    </Block>
                    <Block title="风险提示">
                      <SimpleList items={result.risks} tone="warn" />
                    </Block>
                  </div>

                  <Block title="执行计划">
                    <SimpleList items={result.plan.steps} />
                  </Block>

                  <Block title="证据片段">
                    <div style={{ display: "grid", gap: 12 }}>
                      {result.evidence.map((item, index) => (
                        <div
                          key={`${item.quote}-${index}`}
                          style={{
                            padding: 14,
                            borderRadius: 16,
                            border: "1px solid var(--line)",
                            background: "#fcfaf5",
                          }}
                        >
                          <div style={{ fontWeight: 700, marginBottom: 6 }}>证据 {index + 1}</div>
                          <div style={{ color: "var(--ink)", lineHeight: 1.7 }}>{item.quote}</div>
                          <div style={{ color: "var(--muted)", marginTop: 6 }}>{item.reason}</div>
                        </div>
                      ))}
                    </div>
                  </Block>

                  <Block title="后续跟踪建议">
                    <SimpleList items={result.follow_ups} />
                  </Block>
                </div>
              ) : (
                <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.8 }}>
                  当前还没有分析结果。左侧输入公告、财报或事件文本后，系统会生成任务类型、执行计划、关键要点、风险提示和证据片段。
                </p>
              )}
            </Panel>
          </section>
        </div>
      </section>
    </main>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      style={{
        background: "var(--panel)",
        borderRadius: 24,
        border: "1px solid var(--line)",
        padding: 22,
        boxShadow: "0 16px 40px rgba(31,41,55,0.06)",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: 14, fontSize: 22 }}>{title}</h2>
      {children}
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
}

function SimpleList({ items, tone = "normal" }: { items: string[]; tone?: "normal" | "warn" }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 18, color: tone === "warn" ? "var(--warn)" : "var(--ink)", lineHeight: 1.8 }}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}

function TagRow({ items }: { items: string[] }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {items.map((item) => (
        <span
          key={item}
          style={{
            padding: "9px 12px",
            borderRadius: 999,
            background: "#f7f5ef",
            border: "1px solid var(--line)",
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

const fieldStyle: CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 14,
  border: "1px solid var(--line)",
  background: "#fffdfa",
  outline: "none",
};
