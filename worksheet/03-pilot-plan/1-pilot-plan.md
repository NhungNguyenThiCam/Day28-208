---
artifact: "7 — AI Pilot Plan core"
bai-tap: "Pilot Plan — cam kết hai chiều: xin – hứa – đo – dừng"
phase: "Double Diamond vòng 2 · ◇ giãn → ◆ siết (liệt kê hết rồi chốt gọn)"
time: "~10 phút (xem deck để biết khung giờ chính xác trong buổi)"
input: "02-solution/2-FINAL-solution.md · 00-context.md · prompts/06-pilot-plan-challenge.md"
nop-cuoi: "Không — file trung gian (bản nộp ở 2-FINAL-pitch.md)"
---

# 1 — AI Pilot Plan core

Mục tiêu: viết phần kế hoạch xin pilot — scope, người, data, budget, timeline, metric, exit criteria, adoption, lời hứa, lời xin. Bước này giãn ra (liệt kê hết những thứ cần) rồi siết lại (chốt bản gọn đủ để stakeholder quyết).

Lý do làm bước này: đây là thứ stakeholder dùng để **quyết approve hay dừng**. AI Pilot Plan **không phải proposal xin tiền** — là *cam kết hai chiều*: nhóm xin nguồn lực, đổi lại hứa giao evidence + chấp nhận dừng nếu metric fail. Demo đẹp mà không nói được "xin gì, hứa gì, đo gì, dừng khi nào" → trượt Gate 5.

Quy tắc: **budget tách từng hạng mục, không gộp 1 cục; không có mục "miscellaneous".** Exit criteria phải có người có quyền thực thi, không chỉ trên giấy.

## Quy trình 10 phút

```text
6 phút  — Điền 10 mục core (kéo nguyên liệu từ 00 + 01-frame + 02-solution)
3 phút  — Phần exit criteria + adoption (chỗ nhóm hay bỏ quên)
1 phút  — Tự phản biện
```

---

## 10 mục core

Câu hỏi phụ (tự trả lời):

- Nếu tóm vấn đề không gọn trong 1 câu → nhóm chưa hiểu vấn đề.
- Exit criteria của nhóm có ai DÁM thực thi khi sếp vẫn thích pilot không?
- Adoption: ai dùng đầu tiên — không phải "cả khóa ~500 người"?

### Trả lời

1. **Tóm vấn đề**: Học viên "Newbie" bị gián đoạn luồng học do không hiểu thuật ngữ (block ~60 phút), dẫn đến giảm learning continuity và làm giảm ~15% completion rate module Foundation.
2. **Cách làm + lý do**: Hướng BOOST - Sử dụng Gemini 2.5 Flash kết hợp RAG trên 30 file PDF bài giảng để trả lời tức thì kèm Visual Citation; lý do chọn vì chi phí rẻ ($0.03/conv) và dữ liệu tri thức của AI20k đã sẵn sàng.
3. **Scope pilot**: Phục vụ 100 học viên đăng ký mới · Trong 2 tuần liên tiếp của module Foundation · Gồm 2 phase (Phase 1: 20 học viên test nội bộ; Phase 2: 80 học viên dùng thật). Scale condition: Phase 2 chỉ mở nếu Phase 1 đạt Accuracy ≥ 90% và Citation correctness ≥ 90%.
4. **Người**: Nhóm 208 thực hiện (Nhung PM, Bình Dev, Hùng Pilot) · Anh Hùng (Support Coach) review output rủi ro cao · Program Director có quyền quyết dừng/tiếp tục.
5. **Data**: 30 file PDF bài giảng Days 1-28 + 15 file Video Transcripts · Cơ chế Citation: Trả lời kèm ảnh chụp trang Slide và link Timestamp video tương ứng để SV tự kiểm chứng.
6. **Budget**: 
    - API (Gemini + Tavily Search): $50 (Assumption: ~2,000 sessions × avg 1,000 tokens/session → within Gemini Flash cost envelope ($0.03/conv equivalent)).
    - Nhân sự (Expert Review): 4 giờ/tuần của 1 Support Coach.
    - Infra: $0 (Tận dụng server LMS hiện có).
7. **Timeline + cổng giữa phase**: 
    - Tuần 1: Setup VectorDB, tinh chỉnh Prompt và Unit test nội bộ 20 người.
    - Cổng 1 (Thứ 6): Accuracy nội bộ > 90% mới mở Phase 2.
    - Tuần 2: Mở rộng cho 80 học viên dùng thật trên LMS.
8. **Metrics**:

**North Star Metric:**
- Completion rate: Report LMS (Nhung đo) | Baseline 65% | Ngưỡng đạt +15%

**Guardrail Metrics:**
- Accuracy: Phase 1 internal test | Ngưỡng đạt ≥ 90%
- Citation correctness: Expert review 50 mẫu (Hùng đo) | Ngưỡng đạt ≥ 90%
- Latency: Log hệ thống (Bình đo) | Baseline 60 phút | Ngưỡng đạt < 30 giây

**Operational Metrics:**
- FAQ reduction: Đếm ticket Discord (Nhung đo) | Baseline 200 Q/tuần | Ngưỡng đạt < 120 Q/tuần (-40%)
- Retrieval precision: Log VectorDB (Bình đo) | Ngưỡng đạt ≥ 90% (Top-1 match)

   Leading indicator: Tỷ lệ SV bấm nút "Hữu ích" ngay sau khi Bot giải nghĩa đạt > 70% trong 3 ngày đầu.

9. **Exit criteria**:

| Mức | Điều kiện | Hành động | Ai có quyền dừng |
|---|---|---|---|
| Cảnh báo | Accuracy < 85% hoặc tỷ lệ SV phàn nàn > 15% | Tạm ngắt luồng AI, rà soát lại RAG Chunks & Prompt | Nhung (PM) |
| Nghiêm trọng (Kỹ thuật) | Lỗi hệ thống kéo dài hoặc chi phí vượt định mức | Technical shutdown | Bình (Dev Lead) |
| Nghiêm trọng (Sản phẩm) | AI trả lời sai kiến thức cốt lõi hoặc lộ dữ liệu PII | Dừng Pilot ngay lập tức, fallback về quy trình thủ công | Program Director |

10. **Adoption**: 100 học viên dùng đầu tiên · Workflow: Highlight từ khó -> Nút "Hỏi AI" · **Primary adoption trigger:** Nút "Cần trợ giúp?" tự động hiện sau 20-30s pause tương tác (Stuck detection) · Nhung train SV qua video 2 phút · Nếu SV không dùng, Coach chủ động dẫn dắt SV vào bot qua các câu hỏi FAQ.

---

## Tự phản biện

- Budget đã bao gồm API và thời gian expert review, chưa tính chi phí server lưu trữ vector (đang tận dụng hạ tầng sẵn có).
- Exit criteria có sự phân quyền rõ ràng cho Program Director, đảm bảo tính thực thi nếu rủi ro nghiêm trọng xảy ra.
- Giả định quan trọng: SV sẽ chủ động dùng bot. Nếu SV không dùng, plan B là Coach chủ động dẫn dắt SV vào bot qua các câu hỏi FAQ trên Discord.

---

## Tổng kiểm tra trước khi sang `2-FINAL-pitch.md`

| Hạng mục | Xong? |
|---|---|
| Tóm vấn đề trong 1 câu | x |
| Budget tách hạng mục, không "miscellaneous" | x |
| Metric có baseline + ngưỡng + ai đo | x |
| Exit criteria có người có quyền thực thi (≥2 mức) | x |
| Adoption: chỉ rõ ai dùng đầu tiên | x |

⚑ Coach kiểm tra ở Mốc 4: *"Xin gì? Hứa gì? Đo gì? Dừng khi nào?"*

Sau bước này, mở `2-FINAL-pitch.md` — dồn tất cả thành 5-slide pitch + AI Support Log.

*Liên quan: handbook §A7+§A8 · `templates/ai-pilot-plan-core.md` · `prompts/06-pilot-plan-challenge.md`*
