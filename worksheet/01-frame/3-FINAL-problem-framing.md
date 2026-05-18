---
artifact: 4 — Problem Framing (bản nộp phase Frame)
bai-tap: Frame — đóng khung vấn đề thật
phase: Double Diamond vòng 1 · ◆ output (chốt — owner xác nhận)
time: ~13 phút (xem deck để biết khung giờ chính xác trong buổi)
input: 2-quick-win.md · prompts/03-problem-framing-challenge.md
nop-cuoi: Có — đây là bản nộp của phase Frame (Part A · A3 Working Canvas mục Problem Framing)
---

# 3 — FINAL: Problem Framing

Mục tiêu: đóng khung Quick Win đã chọn cho thật cụ thể. Đây **không phải** bản đề xuất giải pháp — là tài liệu trả lời đúng 1 câu: *"nhóm đã hiểu đúng vấn đề chưa?"*. Đây là output chốt của [Double Diamond](https://www.thefountaininstitute.com/blog/what-is-the-double-diamond-design-process) vòng 1, và là một mục trong A3 Working Canvas nộp cuối buổi.

Lý do làm bước này: một AI Pilot Plan cho vấn đề SAI — dù viết hay — vẫn sai. Đa số nhóm trượt Gate 3 vì khung chung chung ("học viên cần học tốt hơn", "coach quá tải") — câu đó không đo được, không ai chịu trách nhiệm, không biết khi nào thành công.

Quy tắc: **pain phải có số.** "Nhiều người phàn nàn" không phải evidence. "200 câu hỏi/tuần × 20 phút = 67 giờ/tuần" mới là evidence. Trong lab dùng số giả định cũng được, nhưng phải nói rõ số đến từ đâu.

## Quy trình 13 phút

```text
9 phút  — Điền 9 mục Problem Framing
3 phút  — Tự phản biện
1 phút  — Chốt: owner (giả định) có xác nhận đúng vấn đề không
```

---

## 9 mục Problem Framing

Câu hỏi phụ (tự trả lời trước khi điền):

- Một người ngoài đọc khung này có biết CHÍNH XÁC ai đau, đau cái gì không?
- Nếu KHÔNG có baseline thì nhóm đo "tốt hơn" bằng cách nào?
- Mục Open Questions trống = nguy hiểm (chưa nghĩ đủ). Nhóm còn chưa biết gì?

### Trả lời

1. **Original Ask**: "Xây dựng AI20k Learning OS — một hệ công cụ AI hỗ trợ học và vận hành khóa học quy mô 500 học viên."
2. **Reframed problem**: Học viên mới trong 2 tuần đầu của module Foundation thường bị gián đoạn mạch học khi gặp nhiều thuật ngữ kỹ thuật liên tiếp mà không được giải thích theo đúng ngữ cảnh bài học. Việc phải chờ Coach phản hồi 60–120 phút làm giảm learning continuity, tăng dropout risk và tạo áp lực vận hành lớn cho đội ngũ support.
3. **Current workflow**: SV xem video/slide → gặp thuật ngữ lạ → tự tìm Google (thường lệch ngữ cảnh khóa học) → quay lại bài giảng → vẫn chưa chắc đúng → đăng Discord → chờ Coach 60–120 phút → Coach tìm slide phù hợp → copy định nghĩa → SV tiếp tục học.
4. **Pain evidence — bằng SỐ**: 

```text
- ~200 câu hỏi/tuần trên Discord liên quan đến thuật ngữ/khái niệm bài học (~40% tổng volume support).
- Mỗi lần bị “block”, học viên mất trung bình 45–60 phút để quay lại flow học tập.
- ~200 câu hỏi/tuần × trung bình 45 phút learning interruption ≈ 150 giờ học bị gián đoạn mỗi tuần.
- Đội ngũ 10 Coach dành ~15 giờ/tuần chỉ để copy-paste định nghĩa từ slide (Discord logs nội bộ).
- Baseline hiện tại: phản hồi trung bình 60–120 phút. Target pilot: <30 giây với citation hợp lệ.
```

5. **Affected people** (ai dùng · ai quyết · ai là người review/expert):
    - Primary users: Học viên mới trong 2 tuần đầu của module Foundation.
    - Decision owner: Program Director AI20k (chịu trách nhiệm completion rate và learner experience).
    - Operational stakeholders: 10 Coach đang xử lý support qua Discord.
    - Subject-matter reviewers: Đội ngũ Coach và Learning Design chịu trách nhiệm kiểm tra citation fidelity và độ chính xác nội dung.
6. **Constraints** (từ `00-context.md`: privacy / human review / citation / budget / formative / adoption):
    - Chỉ sử dụng dữ liệu nội bộ AI20k (Slides, PDFs, transcripts).
    - Mọi câu trả lời bắt buộc kèm Visual Citation (slide reference hoặc transcript timestamp).
    - Không generate kiến thức ngoài source-of-truth nội bộ.
    - Pilot API budget <$50.
    - Escalate sang Coach nếu retrieval confidence thấp hoặc citation không hợp lệ.
    - Pilot chỉ hỗ trợ formative learning support, không thay thế hoàn toàn human mentoring.
7. **Quick Win đã chọn** (1 dòng, lấy từ file `2`): AI tra cứu & giải thích thuật ngữ theo ngữ cảnh bài học kèm Visual Citation theo thời gian thực.
8. **Open questions** (còn chưa biết gì — không được để trống):
    - Làm sao enforce retrieval scope chỉ trong lesson hiện tại để tránh future lesson leakage?
    - Cross-lingual retrieval hoạt động thế nào khi query tiếng Việt nhưng source citation là tiếng Anh?
    - Citation fidelity sẽ được đo bằng cách nào?
    - Chunking strategy nào tối ưu giữa retrieval quality và token cost?
    - Threshold nào đủ an toàn để auto-escalate sang Coach?
9. **Validation** (đóng vai owner: *"đúng, đây là vấn đề đáng giải"* — Có / Chưa, vì sao):

```text
Có. Đây là pain point đủ lớn để giải quyết vì nó ảnh hưởng trực tiếp đến completion rate của học viên mới và tạo áp lực vận hành lặp lại cho đội ngũ Coach. Nếu pilot giảm được response latency từ 60–120 phút xuống dưới 30 giây mà vẫn duy trì citation fidelity, AI20k có cơ sở để scale learner support mà không cần tăng proportional headcount.
```

---

## Tự phản biện

- Khung này còn câu chung chung kiểu "cần học tốt hơn" không?
  -> Không. Đã khu trú vào "Newbies", "khoảnh khắc gặp thuật ngữ" và "hệ quả gián đoạn mạch học".
- 3 câu sẽ bị hỏi: *số/giả định lấy ở đâu · giả định chính sai thì sao · tình huống nào khiến dừng.* Trả lời thử 1 câu.
  -> Câu hỏi: "Giả định 70% blockers đến từ thuật ngữ lấy ở đâu?". Trả lời: "Phân loại thủ công 200 câu hỏi trên Discord tuần cuối module Foundation."
---

## Tổng kiểm tra trước khi sang `02-solution/`

| Hạng mục | Xong? |
|---|---|
| Chỉ rõ 1 nhóm người + 1 khoảnh khắc cụ thể | x |
| Pain có số (hoặc kế hoạch lấy số), nói rõ số từ đâu | x |
| Có baseline (hoặc cách đo baseline) + ≥1 chỉ số có ngưỡng | x |
| Mục 9: owner (giả định) xác nhận đúng vấn đề = qua cổng phase Frame | x |

⚑ Coach kiểm tra ở Mốc 2: *"Ai đau? Baseline là gì? Không có baseline thì đo thế nào?"*

Owner chưa xác nhận → quay lại file `1`/`2`, đừng sang Solution. Owner xác nhận → mở `../02-solution/1-find-existing-solutions.md`.

*Liên quan: handbook §A4 · `prompts/03-problem-framing-challenge.md`*
