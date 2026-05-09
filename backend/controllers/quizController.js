import pool from '../config/database.js';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Khởi tạo Gemini API
const getGeminiModel = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Chưa cấu hình GEMINI_API_KEY trong file .env');
  }
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
};

// Hàm lấy câu hỏi và đáp án
export const getQuestions = async (req, res) => {
  try {
    const [questions] = await pool.query('SELECT * FROM quiz_questions');
    const [options] = await pool.query('SELECT * FROM quiz_options');

    // Gom đáp án vào từng câu hỏi
    const formattedQuestions = questions.map(q => ({
      ...q,
      options: options.filter(o => o.question_id === q.id).map(o => ({
        id: o.id,
        option_text: o.option_text,
        score_value: o.score_value
      }))
    }));

    res.json({
      success: true,
      data: formattedQuestions
    });
  } catch (error) {
    console.error('Lỗi khi lấy câu hỏi trắc nghiệm:', error);
    res.status(500).json({ success: false, message: 'Lỗi server', error: error.message });
  }
};

// Hàm nộp bài, phân tích bằng Gemini và lưu chức nghiệp vào profile
export const submitQuiz = async (req, res) => {
  const userId = req.user.id;
  
  try {
    // Kiểm tra xem user đã có chức nghiệp chưa (không cho phép làm lại/thay đổi)
    const [userRows] = await pool.query('SELECT personality_code FROM users WHERE id = ?', [userId]);
    if (userRows.length > 0 && userRows[0].personality_code) {
      return res.status(403).json({ 
        success: false, 
        message: 'Bạn đã có chức nghiệp rồi và không thể thay đổi!' 
      });
    }

    const { answers } = req.body; 
    // answers format: [ { questionId: 1, optionText: "..." }, ... ]

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ success: false, message: 'Danh sách câu trả lời không hợp lệ' });
    }

    const model = getGeminiModel();

    // Chuẩn bị prompt để gửi cho Gemini
    let promptStr = `Người dùng đã làm bài trắc nghiệm tính cách. Dưới đây là các câu trả lời của họ:\n\n`;
    answers.forEach((ans, index) => {
      promptStr += `Câu ${index + 1}: ${ans.optionText}\n`;
    });
    promptStr += `\nDựa trên các câu trả lời này, hãy phân tích và đưa ra:
1. Mã tính cách (MBTI) phù hợp nhất (ví dụ: INTJ, ENFP, v.v...).
2. Tên một "chức nghiệp" hoặc vai trò vui nhộn, độc đáo phù hợp với tính cách đó (ví dụ: Kẻ hủy diệt bug, Nhà ngoại giao thiên tài, Sứ giả hòa bình...).
3. Một đoạn mô tả ngắn gọn (khoảng 2-3 câu) về tính cách này.

YÊU CẦU BẮT BUỘC: Bạn phải trả về ĐÚNG MỘT đoạn JSON hợp lệ theo cấu trúc sau, không kèm theo bất kỳ văn bản nào khác (không bọc trong markdown \`\`\`json):
{
  "code": "Mã MBTI",
  "title": "Tên chức nghiệp",
  "description": "Đoạn mô tả ngắn"
}`;

    // Gọi Gemini API
    const result = await model.generateContent(promptStr);
    let textResult = result.response.text();
    
    // Dọn dẹp markdown nếu Gemini trả về thừa
    if (textResult.startsWith('\`\`\`json')) {
      textResult = textResult.substring(7);
      if (textResult.endsWith('\`\`\`')) {
        textResult = textResult.substring(0, textResult.length - 3);
      }
    } else if (textResult.startsWith('\`\`\`')) {
      textResult = textResult.substring(3);
      if (textResult.endsWith('\`\`\`')) {
        textResult = textResult.substring(0, textResult.length - 3);
      }
    }
    
    let personalityData;
    try {
      personalityData = JSON.parse(textResult.trim());
    } catch (parseError) {
      console.error("Lỗi parse JSON từ Gemini:", textResult);
      return res.status(500).json({ success: false, message: 'Không thể phân tích dữ liệu từ AI', raw: textResult });
    }

    const { code, title, description } = personalityData;
    
    // Lưu vào bảng personalities (cập nhật nếu đã tồn tại mã)
    await pool.query(
      `INSERT INTO personalities (code, title, description) VALUES (?, ?, ?) 
       ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description)`,
      [code, title, description]
    );

    // Lưu kết quả làm quiz của user
    await pool.query(
      `INSERT INTO quiz_results (user_id, personality_code, total_score) VALUES (?, ?, ?)`,
      [userId, code, 0] // Điểm có thể set là 0 vì kết quả do AI quyết định
    );

    // Cập nhật mã tính cách vào user profile
    await pool.query(
      `UPDATE users SET personality_code = ? WHERE id = ?`,
      [code, userId]
    );

    res.json({
      success: true,
      data: personalityData,
      message: 'Đã cập nhật chức nghiệp vào profile thành công!'
    });

  } catch (error) {
    console.error('Lỗi khi submit quiz:', error);
    res.status(500).json({ success: false, message: 'Lỗi server khi phân tích bài test', error: error.message });
  }
};
