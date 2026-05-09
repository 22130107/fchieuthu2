-- Xóa dữ liệu cũ (nếu muốn reset lại từ đầu)
-- TRUNCATE TABLE quiz_options;
-- TRUNCATE TABLE quiz_questions;

-- Thêm 10 Câu hỏi (ID từ 1 đến 10)
INSERT INTO quiz_questions (id, question_text, category) VALUES
(1, 'Khi tham gia một bữa tiệc hoặc sự kiện đông người, bạn thường làm gì?', 'personality'),
(2, 'Khi đối mặt với một vấn đề khó khăn, bạn sẽ giải quyết như thế nào?', 'personality'),
(3, 'Vào ngày nghỉ cuối tuần, bạn thích dành thời gian để làm gì nhất?', 'personality'),
(4, 'Trong một nhóm làm việc, vai trò yêu thích của bạn là gì?', 'personality'),
(5, 'Khi đưa ra một quyết định quan trọng, bạn thường dựa vào đâu?', 'personality'),
(6, 'Nếu có ai đó góp ý hoặc chỉ trích bạn, phản ứng đầu tiên của bạn là gì?', 'personality'),
(7, 'Bạn cảm thấy như thế nào khi gặp gỡ những người bạn mới?', 'personality'),
(8, 'Cách tốt nhất để bạn nạp lại năng lượng sau một ngày dài là gì?', 'personality'),
(9, 'Bạn thích làm việc trong một môi trường như thế nào?', 'personality'),
(10, 'Khi mọi thứ không diễn ra theo đúng kế hoạch, bạn sẽ cảm thấy thế nào?', 'personality');
