# 1 — Intake & Breakdown: Interactive LMS Tutor

## Phần A — Phát biểu lại Big Ask bằng lời nhóm

- **Big Ask, viết lại bằng lời nhóm**: Xây dựng Interactive LMS Tutor hoạt động như một “TA 24/7” bên trong LMS, giúp học viên duy trì mạch học (learning continuity) bằng cách vượt qua các điểm nghẽn thuật ngữ theo thời gian thực thông qua truy xuất kiến thức có citation, đồng thời giảm tải FAQ lặp lại cho Coach để hệ thống có thể scale lên 1000+ learners mà không tăng tuyến support thủ công.
- **Tại sao bây giờ**: Quy mô ~500 học viên hiện tại đã vượt ngưỡng chịu tải của 10 Coach (latency phản hồi trung bình 60-120p). Newbies thường bỏ dở video bài giảng khi gặp 2-3 thuật ngữ lạ liên tiếp mà không được giải thích ngay (pain point "ngắt quãng luồng học").
- **Người dùng đầu tiên cụ thể**: Học viên tham gia 2 tuần đầu của khóa học, đối mặt với mật độ thuật ngữ chuyên ngành cao trong các bài giảng Foundation.
- **Kỳ vọng thành công (Success Criteria)**:
    | Metric | Baseline (Hiện tại) | Target (Pilot) |
    |---|---|---|
    | FAQ Discord volume | ~200 câu hỏi/tuần | Giảm 40% |
    | Avg response latency | 60-120 phút | <30 giây |
    | Tutor adoption rate | 0% | >70% (tuần đầu) |
    | Escalation to human Coach | 100% (luôn qua người) | <20% |
    | Foundation completion rate | ~65% | Tăng 15% |
    | CSAT sau interaction | N/A | >4/5 |
- **Ràng buộc (Constraints)**: Ngân sách API <$50 cho Pilot; Dữ liệu chỉ dùng trong kho nội bộ AI20k; Bắt buộc Visual Citation để bảo đảm tính minh bạch và tin cậy.

## Phần B — Bảng kê Use cases (Breakdown) & Chọn lọc

| # | Use case (AI làm gì · cho ai · để họ làm được gì) | Impact | Feasibility | Evidence |
|---|---|:---:|:---:|---|
| 1 | AI tra cứu & giải thích thuật ngữ kèm Visual Citation cho học viên để hiểu nhanh khái niệm mà không chờ Coach. | 5 | 5 | 70% blockers từ thuật ngữ (Discord log) |
| 3 | AI tạo 3-5 câu Mini-quiz kiểm tra hiểu biết ngay sau video cho học viên tự củng cố kiến thức tức thì. | 3 | 4 | Nhu cầu tự kiểm tra kiến thức của SV |
| 5 | AI tự động phân loại & định tuyến câu hỏi cho Coach để giảm khối lượng FAQ lặp lại trên Discord. | 3 | 2 | Cần taxonomy và intent classification phức tạp |
| 6 | AI giải thích chi tiết đáp án sai trong bài Quiz để học viên tự học từ lỗi sai mà không cần hỏi thêm. | 4 | 4 | Giảm đáng kể moment thất vọng khi làm Quiz |

### Selected Pilot Use Case: AI term explanation with citation
**Why selected:**
- **Highest frequency pain point**: Giải quyết ~70% blockers của học viên mới.
- **Low hallucination risk**: Kiến trúc retrieval-only dựa trên học liệu có sẵn giúp kiểm soát đầu ra cực tốt.
- **Fastest path to value**: Giảm thiểu ngắt quãng luồng học (learning interruption) bằng phản hồi gần như tức thời (<30s).
- **Data availability**: Tận dụng tốt tài nguyên có sẵn (Slides, Transcripts).
- **Cost effective**: Phù hợp với budget pilot <$50.

## Phát hiện ban đầu
- 70% các "blockers" của Newbies đến từ việc không hiểu thuật ngữ (Evidence từ Discord logs).
- Dữ liệu tri thức đã số hóa 100% nhưng nằm rải rác ở LMS, Drive và YouTube (Transcript).
- Coach dành trung bình 15h/tuần chỉ để copy-paste các định nghĩa từ Slide trả lời học viên.

## Initial Technical Assumptions
- **Architecture**: Sử dụng Retrieval-first RAG, không thực hiện fine-tune model trong giai đoạn pilot.
- **Source of truth**: Chỉ truy xuất từ kho Slide + Transcript + PDF nội bộ của AI20k.
- **Visual Citation**: Citation bắt buộc bao gồm ảnh chụp slide reference hoặc transcript timestamp tương ứng để người học tự đối soát.
- **Fallback Mechanism**: Tự động escalate sang Coach nếu retrieval relevance dưới threshold an toàn hoặc hệ thống không thể sinh citation hợp lệ (hallucination safeguard).

## Non-goals (Pilot Phase)
- Không hỗ trợ open-ended mentoring hoặc phản biện chuyên sâu.
- Không generate kiến thức nằm ngoài phạm vi kho học liệu nội bộ AI20k.
- Không thay thế hoàn toàn Coach trong các trường hợp học viên bị "stuck" kéo dài hoặc cần hỗ trợ về mặt tâm lý/định hướng.

## Câu hỏi mở
- **Retrieval scope enforcement**: Làm sao giới hạn retrieval chỉ trong lesson context hiện tại để tránh "future lesson leakage"?
- **Cross-lingual semantic retrieval**: Query tiếng Việt nhưng làm sao để preserve citation fidelity từ các tài liệu gốc tiếng Anh?
- **Context-window optimization**: Chiến lược chunking & retrieval nào giúp giữ token/session đủ thấp cho budget <$50 nhưng vẫn duy trì answer quality?