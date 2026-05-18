import type { Page, SlideMeta } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

const theme = {
  bg: '#08111f',
  panel: '#0f1d33',
  panel2: '#13243f',
  text: '#f4f7fb',
  muted: '#98a7bd',
  cyan: '#4dd8ff',
  amber: '#ffb84d',
  green: '#5ee4a8',
  red: '#ff6b6b',
  line: 'rgba(255,255,255,0.14)',
};

const headingStyle: CSSProperties = {
  fontSize: 90,
  fontWeight: 800,
  color: theme.text,
  lineHeight: 1.1,
  letterSpacing: '-0.02em',
  margin: 0,
};

const panelStyle: CSSProperties = {
  background: theme.panel,
  border: `1px solid ${theme.line}`,
  borderRadius: 24,
  padding: 32,
  boxSizing: 'border-box',
};

const PitchFrame = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      overflow: 'hidden',
      padding: 120,
      display: 'flex',
      flexDirection: 'column',
      gap: 34,
      background: `linear-gradient(145deg, ${theme.bg} 0%, #0b1830 60%, #0f1d33 100%)`,
      color: theme.text,
      fontFamily: '"Manrope", "Space Grotesk", sans-serif',
    }}
  >
    {children}
  </div>
);

const Headline = ({ text }: { text: string }) => <h1 style={headingStyle}>{text}</h1>;

const ProofChip = ({
  label,
  tone = theme.cyan,
}: {
  label: string;
  tone?: string;
}) => (
  <div
    style={{
      border: `1px solid ${tone}`,
      color: tone,
      borderRadius: 999,
      padding: '8px 16px',
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      background: 'rgba(255,255,255,0.02)',
    }}
  >
    {label}
  </div>
);

const MetricCard = ({
  value,
  label,
  accent = theme.amber,
}: {
  value: string;
  label: string;
  accent?: string;
}) => (
  <div
    style={{
      ...panelStyle,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minHeight: 170,
      justifyContent: 'center',
    }}
  >
    <div
      style={{
        fontSize: 68,
        fontWeight: 800,
        color: accent,
        lineHeight: 1,
        letterSpacing: '-0.02em',
      }}
    >
      {value}
    </div>
    <div style={{ fontSize: 24, color: theme.muted }}>{label}</div>
  </div>
);

const SlideProblemUser: Page = () => (
  <PitchFrame>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <ProofChip label="Slide 1 · Problem & User" />
      <ProofChip label="Gate 3 Focus" tone={theme.amber} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 36, flex: 1, minHeight: 0 }}>
      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Headline text="Newbies bị block vì thuật ngữ, không phải vì thiếu nỗ lực." />
        <p style={{ margin: 0, fontSize: 32, lineHeight: 1.35, color: theme.text }}>
          Trong 2 tuần đầu module Foundation, luồng học bị gãy khi học viên gặp thuật ngữ kỹ thuật mà phải chờ Coach phản hồi.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <ProofChip label="Primary user: học viên mới" tone={theme.green} />
          <ProofChip label="Owner: Program Director" />
          <ProofChip label="Reviewer: 10 Coach" tone={theme.amber} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ ...panelStyle, background: theme.panel2, padding: 18, fontSize: 22, color: theme.muted }}>
            Current workflow: đọc slide → tự tra Google lệch ngữ cảnh → hỏi Discord → chờ 60-120 phút.
          </div>
          <div style={{ ...panelStyle, background: theme.panel2, padding: 18, fontSize: 22, color: theme.muted }}>
            Target pilot: trả lời dưới 30 giây, luôn có citation từ slide/timestamp.
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <MetricCard value="200" label="Câu hỏi thuật ngữ/tuần" accent={theme.cyan} />
        <MetricCard value="40%" label="Tỷ trọng support volume" accent={theme.amber} />
        <MetricCard value="150h" label="Giờ học gián đoạn/tuần" accent={theme.red} />
        <MetricCard value="15h" label="Coach copy-paste định nghĩa" accent={theme.green} />
      </div>
    </div>
  </PitchFrame>
);

const SlideBreakdownQuickWin: Page = () => (
  <PitchFrame>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <ProofChip label="Slide 2 · Breakdown & Quick Win" />
      <ProofChip label="Gate 2 Passed: 19/20" tone={theme.green} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 32, flex: 1, minHeight: 0 }}>
      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Headline text="Không build cả platform. Chỉ pilot 1 lát cắt có bằng chứng nhanh." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
          {[
            'Tra cứu thuật ngữ + Visual Citation',
            'Mini-quiz sau video bài giảng',
            'Phân loại câu hỏi cho Coach',
            'Giải thích đáp án sai trong quiz',
          ].map((item, index) => (
            <div
              key={item}
              style={{
                ...panelStyle,
                background: theme.panel2,
                padding: '14px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: 24,
                color: theme.text,
              }}
            >
              <span>{item}</span>
              <span style={{ color: index === 0 ? theme.green : theme.muted, fontWeight: 700 }}>
                {index === 0 ? 'Chọn pilot' : 'Để phase sau'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
          Quick Win: AI giải thích thuật ngữ theo ngữ cảnh kèm citation trực quan.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <MetricCard value="5/5" label="Impact" accent={theme.cyan} />
          <MetricCard value="5/5" label="Feasibility" accent={theme.green} />
          <MetricCard value="5/5" label="Evidence nhanh" accent={theme.amber} />
          <MetricCard value="4/5" label="Risk (an toàn)" accent={theme.text} />
        </div>
        <div style={{ ...panelStyle, background: theme.panel2, padding: 18, fontSize: 22, color: theme.muted }}>
          Không chọn mini-quiz và auto-grading ở pilot đầu vì impact lên learning interruption thấp hơn, đồng thời rủi ro hallucination cao hơn.
        </div>
      </div>
    </div>
  </PitchFrame>
);

const SlideSolutionFlow: Page = () => (
  <PitchFrame>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <ProofChip label="Slide 3 · Solution + Visual Flow" />
      <ProofChip label="Approach: BOOST + RAG" tone={theme.cyan} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32, flex: 1, minHeight: 0 }}>
      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Headline text="Model có sẵn + dữ liệu nội bộ + guardrail citation." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
          {[
            '1) Student hỏi: "Backprop là gì?"',
            '2) Vector DB tìm chunk theo day_number <= current_day',
            '3) Re-ranker chọn context phù hợp nhất',
            '4) Gemini 2.5 Flash trả lời + citation slide/timestamp',
            '5) Confidence thấp thì escalate sang Coach',
          ].map((step) => (
            <div
              key={step}
              style={{
                ...panelStyle,
                background: theme.panel2,
                padding: '14px 18px',
                fontSize: 24,
                lineHeight: 1.3,
                color: theme.text,
              }}
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <MetricCard value="<30s" label="Median response latency" accent={theme.green} />
        <MetricCard value=">95%" label="Citation correctness" accent={theme.cyan} />
        <MetricCard value="$50" label="API budget / 2 tuần pilot" accent={theme.amber} />
        <div style={{ ...panelStyle, flex: 1, background: theme.panel2, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 24, color: theme.text, fontWeight: 700 }}>Safety Rules</div>
          <div style={{ fontSize: 20, color: theme.muted }}>Similarity ≥ 0.8: trả lời đầy đủ + citation.</div>
          <div style={{ fontSize: 20, color: theme.muted }}>0.6-0.8: trả lời kèm cảnh báo độ chắc chắn.</div>
          <div style={{ fontSize: 20, color: theme.muted }}>{'< 0.6'}: từ chối + gợi ý gửi Coach.</div>
        </div>
      </div>
    </div>
  </PitchFrame>
);

const SlidePilotPlan: Page = () => (
  <PitchFrame>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <ProofChip label="Slide 4 · AI Pilot Plan" />
      <ProofChip label="Xin - Hứa - Đo - Dừng" tone={theme.amber} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, flex: 1, minHeight: 0 }}>
      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Headline text="Pilot 2 tuần, scope hẹp, ra quyết định nhanh." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
          {[
            'Scope: 100 học viên mới (Foundation), 2 phase (20 internal + 80 live).',
            'Team: Nhung PM, Bình Dev, Hùng Pilot; Program Director quyết định stop/go.',
            'Data: 30 PDF Days 1-28 + 15 transcript; trả lời luôn kèm visual citation.',
            'Timeline: Tuần 1 setup + test, Tuần 2 chạy thật trong LMS.',
          ].map((item) => (
            <div
              key={item}
              style={{
                ...panelStyle,
                background: theme.panel2,
                padding: '14px 18px',
                fontSize: 23,
                lineHeight: 1.3,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <MetricCard value="$50" label="API budget pilot" accent={theme.amber} />
          <MetricCard value="4h/w" label="Coach review time" accent={theme.cyan} />
          <MetricCard value=">=90%" label="Gate 1 accuracy" accent={theme.green} />
          <MetricCard value="2 tuần" label="Pilot duration" accent={theme.text} />
        </div>

        <div style={{ ...panelStyle, background: theme.panel2, padding: 18 }}>
          <div style={{ fontSize: 24, color: theme.text, fontWeight: 700, marginBottom: 8 }}>Mid-Pilot Gate</div>
          <div style={{ fontSize: 21, color: theme.muted, lineHeight: 1.35 }}>
            Chỉ mở phase 2 khi accuracy nội bộ ≥ 90% và citation correctness ≥ 90%. Không đạt thì dừng để sửa retrieval/prompt, không mở rộng.
          </div>
        </div>
      </div>
    </div>
  </PitchFrame>
);

const SlideMetricsAsk: Page = () => (
  <PitchFrame>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <ProofChip label="Slide 5 · Metric, Exit Criteria, Ask" />
      <ProofChip label="Gate 5 Decision Slide" tone={theme.green} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 28, flex: 1, minHeight: 0 }}>
      <div style={{ ...panelStyle, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Headline text="Nếu số không đạt, pilot phải dừng." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <MetricCard value="+15%" label="Completion rate uplift" accent={theme.green} />
          <MetricCard value="-40%" label="FAQ Discord reduction" accent={theme.cyan} />
          <MetricCard value="<30s" label="Response latency" accent={theme.amber} />
          <MetricCard value=">=90%" label="Citation correctness" accent={theme.text} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ ...panelStyle, background: theme.panel2, padding: 16 }}>
          <div style={{ fontSize: 22, color: theme.red, fontWeight: 700, marginBottom: 6 }}>Exit Criteria</div>
          <div style={{ fontSize: 20, color: theme.muted }}>Accuracy {'<85%'} hoặc complaint {'>15%'}: PM tạm ngắt AI.</div>
          <div style={{ fontSize: 20, color: theme.muted }}>Lỗi kỹ thuật kéo dài hoặc cost vượt định mức: Dev shutdown kỹ thuật.</div>
          <div style={{ fontSize: 20, color: theme.muted }}>Sai kiến thức cốt lõi hoặc lộ PII: Program Director dừng ngay.</div>
        </div>

        <div style={{ ...panelStyle, border: `1px solid ${theme.green}`, background: 'rgba(94,228,168,0.08)', padding: 18 }}>
          <div style={{ fontSize: 22, color: theme.green, fontWeight: 800, marginBottom: 8 }}>Lời Xin Phê Duyệt</div>
          <div style={{ fontSize: 24, color: theme.text, lineHeight: 1.3 }}>
            Xin phê duyệt pilot 2 tuần với ngân sách API $50 và 20% bandwidth của 1 Support Coach.
          </div>
          <div style={{ fontSize: 20, color: theme.muted, marginTop: 10 }}>
            Đổi lại nhóm cam kết báo cáo minh bạch metric hằng ngày và chấp nhận dừng nếu fail exit criteria.
          </div>
        </div>
      </div>
    </div>
  </PitchFrame>
);

export const meta: SlideMeta = {
  title: 'Day28-208 FINAL Lab Pitch Deck (5 Slides)',
};

export default [
  SlideProblemUser,
  SlideBreakdownQuickWin,
  SlideSolutionFlow,
  SlidePilotPlan,
  SlideMetricsAsk,
] satisfies Page[];
