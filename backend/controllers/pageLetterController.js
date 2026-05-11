import { validationResult } from 'express-validator';
import pool from '../config/database.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Parse content JSON safely
const parseContent = (raw) => {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.__type === 'page_letter') return parsed;
  } catch (_) {}
  return null;
};

// ─── GET /api/page-letters  (public) ─────────────────────────────────────────
// Trả về 2 lá thư hiển thị trên LetterPage (slot 1 và slot 2)
export const getPageLetters = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, content, updated_at
       FROM letters
       WHERE is_public = 1
         AND JSON_VALID(content) = 1
         AND JSON_UNQUOTE(JSON_EXTRACT(content, '$.__type')) = 'page_letter'
       ORDER BY JSON_EXTRACT(content, '$.slot') ASC
       LIMIT 2`
    );

    const letters = rows.map((r) => ({
      id: r.id,
      updated_at: r.updated_at,
      ...parseContent(r.content),
    }));

    res.json({ success: true, data: letters });
  } catch (error) {
    console.error('getPageLetters error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ─── PUT /api/admin/page-letters/:slot  (admin only) ─────────────────────────
// Tạo hoặc cập nhật lá thư theo slot (1 hoặc 2)
export const upsertPageLetter = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const slot = parseInt(req.params.slot);
    if (slot !== 1 && slot !== 2) {
      return res.status(400).json({ success: false, message: 'Slot must be 1 or 2' });
    }

    const { greeting, body, signature } = req.body;

    const contentJson = JSON.stringify({
      __type: 'page_letter',
      slot,
      greeting,
      body,   // string[]
      signature,
    });

    // Tìm letter slot này nếu đã tồn tại
    const [existing] = await pool.query(
      `SELECT id FROM letters
       WHERE is_public = 1
         AND JSON_VALID(content) = 1
         AND JSON_UNQUOTE(JSON_EXTRACT(content, '$.__type')) = 'page_letter'
         AND JSON_EXTRACT(content, '$.slot') = ?
       LIMIT 1`,
      [slot]
    );

    if (existing.length > 0) {
      // Update
      await pool.query(
        'UPDATE letters SET content = ?, updated_at = NOW() WHERE id = ?',
        [contentJson, existing[0].id]
      );

      await pool.query(
        'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
        [req.user.id, 'update_page_letter', 'letter', existing[0].id, JSON.stringify({ slot })]
      );

      return res.json({ success: true, message: `Slot ${slot} updated`, id: existing[0].id });
    } else {
      // Insert — cần sender_id hợp lệ, dùng admin user
      const [result] = await pool.query(
        'INSERT INTO letters (sender_id, content, is_public, delivery_date) VALUES (?, ?, 1, NOW())',
        [req.user.id, contentJson]
      );

      await pool.query(
        'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
        [req.user.id, 'create_page_letter', 'letter', result.insertId, JSON.stringify({ slot })]
      );

      return res.status(201).json({ success: true, message: `Slot ${slot} created`, id: result.insertId });
    }
  } catch (error) {
    console.error('upsertPageLetter error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
