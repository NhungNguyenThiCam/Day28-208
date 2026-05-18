---
artifact: 3 — Quick Win Selection
bai-tap: Frame — chọn lát cắt làm trước
phase: Double Diamond vòng 1 · ◆ siết (hội tụ về 1 lựa chọn)
time: ~10 phút (xem deck để biết khung giờ chính xác trong buổi)
input: 1-intake-breakdown.md · prompts/02-quick-win-challenge.md
nop-cuoi: Không — file trung gian (bản chốt phase này ở 3-FINAL-problem-framing.md)
---

# 2 — Quick Win: chọn lát cắt làm trước

Mục tiêu: từ 5–8 use case ở file `1`, chấm điểm nhanh và chốt **1 Quick Win** để pilot đầu tiên — kèm lý do chọn và lý do *không* chọn các phần khác. Đây là nửa "siết lại" của [Double Diamond](https://www.thefountaininstitute.com/blog/what-is-the-double-diamond-design-process) vòng 1.

Lý do làm bước này: đây là quyết định quan trọng nhất của phase Frame. Quick Win **không phải** phần dễ nhất hay nghe hay nhất — là phần *chứng minh được giá trị nhanh và có người ủng hộ*. Chọn sai → pilot fail → mất uy tín → khó xin pilot tiếp. Nhóm phải chọn được *và bảo vệ được bằng lý do*, không bằng cảm tính.

Quy tắc: **điểm số chỉ là gợi ý, không phải đáp án.** Đừng để con số quyết thay nhóm — nó chỉ giúp so sánh.

## Bước 0 — Lấy 4–6 use case mạnh nhất từ file `1` (1 phút)

1. AI tra cứu & giải thích thuật ngữ kèm Visual Citation cho học viên.
2. AI tạo Mini-quiz kiểm tra hiểu biết ngay sau video bài giảng.
3. AI tự động phân loại & định tuyến câu hỏi cho Coach.
4. AI giải thích chi tiết đáp án sai trong bài Quiz.

---

## Quy trình 10 phút

```text
1 phút  — Bước 0: chọn 4–6 ứng viên
5 phút  — Phần A: chấm điểm 4 trục
3 phút  — Phần B: 1 lý do nên / 1 lý do không cho top 2
1 phút  — Phần C: chốt + ai ủng hộ + cái KHÔNG chọn
```

---

## Phần A — Chấm điểm 4 trục (1–5 mỗi trục)

Câu hỏi phụ (tự trả lời):

- "Risk" ở đây là *sai thì mất gì* — chọn đúng việc chính của user (task centrality) thì sai cũng đỡ đau; chọn việc lớn nhất thì sai rất đắt. Use case nào risk thấp thật?
- Use case nào có sẵn data + có người trong AI20k thật sự muốn dùng?

| Use case | Impact | Feasibility | Evidence nhanh | Risk (cao = an toàn) | Tổng |
|---|:--:|:--:|:--:|:--:|:--:|
| 1. Tra cứu & giải thích thuật ngữ + Visual Citation | 5 | 5 | 5 | 4 | 19 |
| 3. Mini-quiz kiểm tra hiểu biết ngay sau video | 3 | 4 | 3 | 5 | 15 |
| 5. Phân loại & định tuyến câu hỏi cho Coach | 3 | 2 | 4 | 3 | 12 |
| 6. Giải thích chi tiết đáp án sai trong bài Quiz | 4 | 4 | 3 | 3 | 14 |

(Thang điểm chi tiết: `templates/quick-win-scoring.md`.)

## Phần B — 1 lý do nên / 1 lý do không, cho top 2

**Ứng viên A — Tra cứu & giải thích thuật ngữ kèm Visual Citation**

```text
Nên chọn vì: Giải quyết trực tiếp nút thắt lớn nhất của Newbies (70% blockers), dữ liệu bài giảng đã số hóa sẵn sàng.
Không nên vì: Nếu retrieval hoặc citation mapping sai, hệ thống có thể làm giảm trust của học viên ngay từ interaction đầu tiên (risk về fidelity).
```

**Ứng viên B — Phân loại & định tuyến câu hỏi cho Coach**

```text
Nên chọn vì: Giúp đội ngũ Coach thoát khỏi các câu hỏi lặp lại ngay lập tức, tập trung vào các câu hỏi chuyên sâu của SV.
Không nên vì: Giá trị chủ yếu tối ưu vận hành nội bộ cho Coach thay vì giải quyết trực tiếp learning interruption của học viên — khó tạo adoption momentum cho pilot đầu tiên.
```

## Phần C — Chốt Quick Win

- **Quick Win nhóm chọn**: AI tra cứu & giải thích thuật ngữ kèm Visual Citation.
- **Vì sao chọn cái này trước**: Đạt điểm tổng cao nhất (19/20). Giải quyết trực tiếp "nút thắt" lớn nhất (70% blockers) của học viên mới. Dữ liệu bài giảng đã số hóa sẵn sàng giúp triển khai RAG nhanh chóng.
- **Ai trong AI20k sẽ ủng hộ pilot này**: Program Director (để đạt mục tiêu scale 1000+ học viên) và đội ngũ 10 Coach (để thoát khỏi 15h/tuần trả lời FAQ lặp lại).
- **Nhóm KHÔNG chọn gì + vì sao**: 1. Mini-quiz (Impact thấp hơn việc gỡ block học tập). 2. Giải thích đáp án sai (Feasibility thấp hơn do rủi ro ảo giác cao).

---

## Phát hiện ban đầu

- 70% blockers của Newbies đến từ việc không hiểu thuật ngữ (theo Discord logs).
- Coach dành trung bình 15h/tuần chỉ để copy-paste các định nghĩa từ Slide trả lời học viên.

## Câu hỏi mở (mang sang Problem Framing)

- Làm sao để Bot chỉ trích dẫn đúng slide của bài học hiện tại để tránh "spoil" kiến thức ngày sau?
- Cơ chế xử lý các câu hỏi bằng tiếng Việt nhưng tài liệu trích dẫn là tiếng Anh (Cross-lingual RAG)?

---

## Tổng kiểm tra trước khi sang `3-FINAL-problem-framing.md`

| Hạng mục | Xong? |
|---|---|
| Có bảng chấm 4 trục cho ≥4 use case | x |
| Chốt 1 Quick Win, lý do bám số/impact (không "nghe hay") | x |
| Nêu rõ ai ủng hộ pilot này | x |
| Ghi rõ ≥2 phần KHÔNG chọn + lý do | x |

⚑ Đây là phần coach kiểm tra ở Mốc 1: *"Vì sao không làm full tool? Vì sao chọn lát cắt này trước?"*

Sau bước này, mở `3-FINAL-problem-framing.md` — đóng khung vấn đề thật (bản nộp của phase Frame).

*Liên quan: handbook §A3 · `templates/quick-win-scoring.md` · `prompts/02-quick-win-challenge.md`*
