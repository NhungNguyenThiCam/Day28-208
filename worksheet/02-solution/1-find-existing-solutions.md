# 1 — Find Existing Solutions

## Pattern: Knowledge Retrieval with Citation (RAG)

| Tầng | Giải pháp | Bài học áp dụng |
|---|---|---|
| Map | Stripe Docs AI / Notion Q&A | Retrieval-first architecture giúp tăng trust vì mọi câu trả lời đều truy xuất được nguồn gốc từ tài liệu chính thống. |
| Tiền lệ | Intercom Fin AI Agent | Chỉ trả lời khi retrieval confidence vượt threshold an toàn; tự động fallback sang human support khi Knowledge Base không đủ chắc chắn. |
| Phản chứng | Air Canada chatbot | AI-generated policy claims không có grounding có thể gây mất trust và liability. Citation bắt buộc là control mechanism sống còn, không phải UI decoration. |

## Vì sao RAG phù hợp với bài toán này?
- **Knowledge Retrieval Focus**: Vấn đề trọng tâm là tra cứu tri thức trong phạm vi hẹp (bounded domain), không phải lý luận (reasoning) mở.
- **Existing Assets**: Tận dụng tốt Source-of-truth đã có sẵn dưới dạng slide, transcript và tài liệu PDF chính thống của AI20k.
- **Hallucination Safeguard**: Nội dung học thuật cần chính xác tuyệt đối; RAG giúp grounding câu trả lời vào dữ liệu thực tế thay vì để mô hình tự sinh.
- **Context-Bound Queries**: Câu hỏi của học viên thường ngắn, xoay quanh các khái niệm trong bài và dễ dàng đối soát bằng citation.

## Hướng rút gọn cho Pilot (Smallest Deployable Architecture)
Thay vì xây dựng một hệ thống quản lý học tập (LMS) hoàn chỉnh, nhóm chọn **“retrieval-first assistant”** như lát cắt nhỏ nhất để chứng minh giá trị AI nhanh nhất.
- **Model Strategy**: Gemini 2.5 Flash phù hợp cho Pilot nhờ context window lớn và chi phí thấp, hỗ trợ retrieval trên nhiều tài liệu bài giảng cùng lúc. Tuy nhiên, nhóm vẫn cần thực hiện chunking và retrieval filtering để đảm bảo citation fidelity (độ khớp trích dẫn) và tối ưu hóa token cost thay vì nạp thô dữ liệu.
- **Smallest Valuable Slice**: Pilot sẽ tập trung vào tra cứu thuật ngữ theo thời gian thực từ 30 file bài giảng Foundation kèm Visual Citation. Các tính năng phức tạp như quiz generation hay coaching automation sẽ được lùi lại các giai đoạn sau.

## Build vs Buy Reasoning
- **No Foundation Building**: Không xây dựng hay fine-tune mô hình riêng để tiết kiệm thời gian và chi phí (Fastest path to Pilot).
- **Strategic Value**: Giá trị cốt lõi của giải pháp nằm ở **retrieval quality + citation UX + lesson scoping**, không nằm ở việc huấn luyện mô hình.
- **Leveraging Ecosystem**: Tận dụng Gemini Flash giúp đội ngũ tập trung nguồn lực vào việc làm sạch dữ liệu và tối ưu Prompt Flow.

## Non-goals (Phase này chưa phân tích)
- Fine-tuning custom model chuyên biệt.
- Agentic workflow đa bước phức tạp.
- Thay thế hoàn toàn hệ thống LMS hiện có.
- Autonomous tutoring (Gia sư tự hành hoàn toàn không có sự giám sát của Coach).