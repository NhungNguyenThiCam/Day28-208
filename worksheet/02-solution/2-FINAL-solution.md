# 2 — FINAL: Solution

## 1. Approach: BOOST
- **Quyết định**: Sử dụng Gemini 2.5 Flash kết hợp kiến trúc RAG (Retrieval-Augmented Generation).
- **Lý do (Decision Tree)**: Bài toán tra cứu thuật ngữ không phải là lợi thế cạnh tranh cốt lõi cần Build mô hình riêng, nhưng dữ liệu (Slide AI20k) là dữ liệu riêng tư. Hướng BOOST cho phép bảo mật dữ liệu mà vẫn tận dụng được trí thông minh của các model hàng đầu với chi phí API cực thấp ($0.03/conv).

## 2. Dữ liệu & Chuyên gia
- **Dữ liệu**: 30 file PDF bài giảng module Foundation (Days 1-28) + 15 file Video Transcripts từ YouTube.
- **Expert Review**: Anh Hùng (Support Coach) sẽ tham gia rà soát 50 lượt chat đầu tiên để tinh chỉnh Prompt, đảm bảo AI không trích dẫn nhầm ngữ cảnh bài học.

## 3. Bản vẽ trực quan (Sequence Prompt Flow)

```text
   Học viên (S)      AI Tutor (T)       Vector DB (V)      Re-ranker (R)     Gemini Flash (L)
      |                    |                  |                  |                  |
      | "Backprop là gì?"  |                  |                  |                  |
      |------------------->|                  |                  |                  |
      |                    | Semantic Search  |                  |                  |
      |                    |----------------->|                  |                  |
      |                    |                  | k chunks tiềm năng                  |
      |                    |                  |----------------->|                  |
      |                    |                  |                  | Chọn context tốt |
      |                    |<------------------------------------| (Ranked)         |
      |                    |                  |                  |                  |
      |                    | [Prompt] + [Ranked Context]         |                  |
      |                    |------------------------------------------------------->|
      |                    |                  |                  |                  |
      |                    |                  |                  | "Backprop là..." |
      |                    |<-------------------------------------------------------|
      |                    |                  |                  |                  |
      | Hiện câu trả lời   |                  |                  |                  |
      |<-------------------|                  |                  |                  |
```

## 4. Kiểm chứng
- **Đã chắc**: Khả năng đọc PDF và trích xuất text của LLM hiện nay rất tốt.
- **Chưa chắc**: Việc hiển thị Visual Citation (ảnh chụp slide) cần xử lý kỹ thuật keyframe extraction.

## 5. Prompt Strategy & Scope Enforcement

Để đảm bảo AI luôn ưu tiên bài học hiện tại và không trả lời kiến thức của các ngày sau (tránh gây nhiễu), nhóm áp dụng chiến lược 2 lớp:

### A. Metadata Filtering (Lớp chặn dữ liệu)
Mỗi đoạn dữ liệu (chunk) trong Vector Database sẽ được đính kèm metadata `day_number`. Khi học viên đặt câu hỏi, hệ thống tự động gán tham số `current_day` từ session của học viên vào câu lệnh truy vấn.

**Logic truy vấn:**
```json
{
  "query": "Backpropagation là gì?",
  "filter": { "day_number": { "$lte": 5 } } 
}
```
*(Ví dụ: Nếu SV đang ở Day 5, hệ thống chỉ tìm trong tài liệu từ Day 1 đến Day 5).*

### B. System Prompt Design (Lớp chỉ dẫn AI)
Sử dụng Prompt có cấu trúc "Role-Context-Constraint" để ép AI tập trung vào slide hiện tại.

**Prompt mẫu cho Gemini 2.5 Flash:**
```text
ROLE: Bạn là Interactive Tutor của khóa học AI20k.
CONTEXT: Học viên đang xem bài học [Day {{current_day}}: {{lesson_title}}].

DATA:
{{retrieved_chunks}}

TASK:
1. Ưu tiên giải thích thuật ngữ dựa trên slide của [Day {{current_day}}].
2. Nếu không có trong ngày hiện tại, hãy tìm trong các ngày trước đó (Day < {{current_day}}).
3. Nếu thông tin thuộc Day > current_day: Tuyệt đối không giải thích chi tiết. Hãy phản hồi ngắn gọn rằng đây là "nội dung sẽ học ở các bài sau" để duy trì mạch học (learning continuity).

CONSTRAINTS:
- Trích dẫn chính xác trang slide theo định dạng: [Nguồn: Slide {{day}}, Trang {{page}}].
- Nếu thuật ngữ chưa từng xuất hiện trong context được cung cấp, hãy phản hồi: "Thuật ngữ này chưa có trong học liệu bạn đã trải qua. Bạn có muốn hỏi về nội dung nào khác trong bài hôm nay không?"

TONE: Ngắn gọn, chuyên nghiệp, khuyến khích học viên đối chiếu slide.
```

### C. Fallback logic
Áp dụng phân cấp phản hồi (Fallback hierarchy) để đảm bảo tính an toàn:
1. **Similarity ≥ 0.8**: Trả lời đầy đủ + Trích dẫn (Visual Citation).
2. **0.6 – 0.8**: Trả lời kèm cảnh báo ("Thông tin này có thể không đầy đủ, hãy đối chiếu thêm với tài liệu bài học").
3. **< 0.6**: Từ chối giải nghĩa, yêu cầu học viên làm rõ câu hỏi hoặc gợi ý nút "Gửi câu hỏi cho Coach".

## 6. Định nghĩa thành công (Success Metrics)
Hệ thống được coi là vận hành tốt nếu đạt các ngưỡng sau:
- **Median response latency**: < 30 giây.
- **Citation correctness rate**: > 95% (Khớp đúng slide/timestamp theo đánh giá của chuyên gia).
- **Tutor adoption rate**: > 70% học viên module Foundation sử dụng công cụ ít nhất 1 lần/tuần.
- **Coach escalation reduction**: Giảm ≥ 40% khối lượng ticket FAQ trên Discord.
- **Clarity score**: > 4/5 (Học viên đánh giá độ dễ hiểu của câu trả lời).

## 7. Các kịch bản lỗi tiềm ẩn (Failure Modes)
- **Retrieval noise**: Hệ thống trả về sai slide do thuật ngữ xuất hiện ở nhiều bối cảnh khác nhau -> Gây hiểu lầm.
- **Chunking issue**: Cắt nhỏ tài liệu quá mức làm mất ngữ cảnh (context dilution) của các công thức phức tạp.
- **Cross-lingual mismatch**: Query tiếng Việt không khớp với thuật ngữ chuyên ngành trong slide tiếng Anh.
- **Over-strict scope**: Học viên bị từ chối trả lời dù câu hỏi có liên quan, gây ức chế (no-answer frustration).