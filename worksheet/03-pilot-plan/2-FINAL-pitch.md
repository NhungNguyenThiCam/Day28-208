# 2 — FINAL: Pitch & AI Support Log

## File deck để chấm điểm
- PDF chính thức: `worksheet/03-pilot-plan/Day28-208-FINAL-5-slide-pitch.pdf`
- Source Open Slide: `open-slide-workspace/slides/day28-208-final-pitch-deck/index.tsx`

## Phần 1: 5-slide Pitch (Nháp nội dung)

### Slide 1: Vấn đề & Người dùng
- **Vấn đề**: Newbies mất ~150 giờ học/tuần do bị "block" bởi thuật ngữ, khiến tỷ lệ hoàn thành module Foundation chỉ đạt 65%.
- **Giải pháp**: Interactive LMS Tutor - Gia sư ảo giải đáp tức thì 24/7.

### Slide 2: Phân rã & Quick Win
- **Breakdown**: 7 use cases từ tra cứu thuật ngữ đến sinh kịch bản Role-play.
- **Quick Win**: Tra cứu thuật ngữ kèm Visual Citation (trích dẫn Slide). Lý do: Feasibility cao nhất (data sẵn), Impact thấy ngay.

### Slide 3: Cách làm & Bản vẽ trực quan
- **Approach**: BOOST (Sử dụng Gemini/GPT-4o-mini + RAG trên kho Slide/PDF).
- **Visual**: [Mô tả User Flow: Học viên highlight từ khó -> Chatbot hiện định nghĩa + ảnh chụp Slide chứa từ đó].

### Slide 4: AI Pilot Plan (Xin - Hứa)
- **Phạm vi**: 100 học viên mới trong 2 tuần. Ngân sách: $50 API.
- **Cam kết**: Giảm 40% FAQ trên Discord, độ chính xác định nghĩa > 90%.

### Slide 5: Đo lường & Lời xin
- **Exit Criteria**: Dừng nếu độ chính xác < 80% hoặc chi phí vượt $200/tháng.
- **Lời xin**: Phê duyệt $50 và 20% thời gian của 1 Support Coach để review tài liệu RAG.

---

## Phần 2: AI Support Log (Bằng chứng "Accept & Change")

**1. AI đã giúp gì:**
- Tự động bóc tách yêu cầu "Learning OS" mơ hồ thành 7 use case cụ thể cho Track 2.
- Gợi ý các con số giả định về "Pain evidence" (200 câu hỏi/tuần, 15h Coach/tuần) sát với thực tế vận hành lớp học 500 người.
- Xây dựng bảng chấm điểm 4 trục để chọn Quick Win một cách khách quan thay vì cảm tính.

**2. AI đưa output nghe hợp lý nhưng nhóm phải sửa/phản biện (Change):**
- **AI gợi ý**: Ban đầu AI đề xuất làm "AI chấm điểm bài tập" làm Quick Win.
- **Nhóm sửa**: Phản biện rằng rủi ro "ảo giác" (hallucination) trong chấm điểm là quá cao cho một Pilot 2 tuần. Nhóm quyết định đổi sang "Tra cứu thuật ngữ" vì an toàn và dễ chứng minh giá trị hơn.
- **AI gợi ý**: Dùng mô hình GPT-4o đắt đỏ.
- **Nhóm sửa**: Ép AI tính toán lại theo hướng dùng mô hình Flash/Mini (Hybrid) để tuân thủ ràng buộc "ngân sách hạn hẹp" trong context.

**3. Phần nào nhóm tự lập luận, không copy AI (Accept with Logic):**
- **Chọn Track 2**: Nhóm tự quyết định dựa trên kinh nghiệm làm AI Travel Assistant (RAG) ở Day 27 để tối ưu tốc độ triển khai.
- **Phân vai RACI**: Nhung giữ Frame, Bình lo Solution, Hùng lo Pilot Plan dựa trên thế mạnh thực tế của các thành viên.
- **Baseline phản hồi**: Nhóm tự xác định mốc 60-120 phút dựa trên trải nghiệm thực tế khi chờ Coach trả lời trên Discord của khóa học.

---
**Xác nhận**: Toàn bộ hồ sơ đã qua rà soát bởi Nhung (PM), đảm bảo tính logic và nhất quán giữa các phase.
