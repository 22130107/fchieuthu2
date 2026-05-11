import { validationResult } from 'express-validator';
import pool from '../config/database.js';

// Create a new wish
export const createWish = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { content, is_public } = req.body;
    const userId = req.user.id;

    const [result] = await pool.query(
      'INSERT INTO wishes (user_id, content, is_public, is_approved) VALUES (?, ?, ?, ?)',
      [userId, content, is_public !== undefined ? is_public : 1, 0]
    );

    const [wishes] = await pool.query(
      `SELECT w.*, u.username, u.full_name, u.avatar_url 
       FROM wishes w 
       JOIN users u ON w.user_id = u.id 
       WHERE w.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Wish created successfully',
      data: wishes[0]
    });

  } catch (error) {
    console.error('Create wish error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get all wishes (public and approved, or user's own wishes)
export const getWishes = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    const { status, limit = 50, offset = 0 } = req.query;

    // Ensure wish_likes table exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS wish_likes (
        id INT NOT NULL AUTO_INCREMENT,
        wish_id INT NOT NULL,
        user_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY unique_wish_like (wish_id, user_id),
        FOREIGN KEY (wish_id) REFERENCES wishes(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
    `);

    let query = `
      SELECT w.*, u.username, u.full_name, u.avatar_url,
             approver.username as approver_username,
             COUNT(DISTINCT wl.id) as like_count
             ${userId ? ', MAX(CASE WHEN wl2.user_id = ? THEN 1 ELSE 0 END) as is_liked' : ', 0 as is_liked'}
      FROM wishes w
      JOIN users u ON w.user_id = u.id
      LEFT JOIN users approver ON w.approved_by = approver.id
      LEFT JOIN wish_likes wl ON wl.wish_id = w.id
      ${userId ? 'LEFT JOIN wish_likes wl2 ON wl2.wish_id = w.id AND wl2.user_id = ?' : ''}
      WHERE 1=1
    `;
    const params = userId ? [userId, userId] : [];

    if (userId) {
      query += ` AND (w.user_id = ? OR (w.is_public = 1 AND w.is_approved = 1))`;
      params.push(userId);
    } else {
      query += ` AND w.is_public = 1 AND w.is_approved = 1`;
    }

    if (status === 'pending') {
      query += ` AND w.is_approved = 0`;
    } else if (status === 'approved') {
      query += ` AND w.is_approved = 1`;
    }

    query += ` GROUP BY w.id ORDER BY w.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [wishes] = await pool.query(query, params);

    res.json({
      success: true,
      data: wishes,
      pagination: { limit: parseInt(limit), offset: parseInt(offset), total: wishes.length },
    });
  } catch (error) {
    console.error('Get wishes error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get user's own wishes
export const getMyWishes = async (req, res) => {
  try {
    const userId = req.user.id;

    const [wishes] = await pool.query(
      `SELECT w.*, u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM wishes w 
       JOIN users u ON w.user_id = u.id 
       LEFT JOIN users approver ON w.approved_by = approver.id
       WHERE w.user_id = ?
       ORDER BY w.created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      data: wishes
    });

  } catch (error) {
    console.error('Get my wishes error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get a single wish by ID
export const getWishById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user ? req.user.id : null;

    const [wishes] = await pool.query(
      `SELECT w.*, u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM wishes w 
       JOIN users u ON w.user_id = u.id 
       LEFT JOIN users approver ON w.approved_by = approver.id
       WHERE w.id = ?`,
      [id]
    );

    if (wishes.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Wish not found' 
      });
    }

    const wish = wishes[0];

    // Check if user has permission to view this wish
    if (!wish.is_public && wish.user_id !== userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'You do not have permission to view this wish' 
      });
    }

    res.json({
      success: true,
      data: wish
    });

  } catch (error) {
    console.error('Get wish error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Update a wish (only by owner)
export const updateWish = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, is_public } = req.body;
    const userId = req.user.id;

    // Check if wish exists and belongs to user
    const [wishes] = await pool.query(
      'SELECT * FROM wishes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (wishes.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Wish not found or you do not have permission to update it' 
      });
    }

    const updates = [];
    const values = [];

    if (content !== undefined) {
      updates.push('content = ?');
      values.push(content);
    }
    if (is_public !== undefined) {
      updates.push('is_public = ?');
      values.push(is_public);
    }

    if (updates.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No fields to update' 
      });
    }

    values.push(id);

    await pool.query(
      `UPDATE wishes SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    // Get updated wish
    const [updatedWishes] = await pool.query(
      `SELECT w.*, u.username, u.full_name, u.avatar_url 
       FROM wishes w 
       JOIN users u ON w.user_id = u.id 
       WHERE w.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Wish updated successfully',
      data: updatedWishes[0]
    });

  } catch (error) {
    console.error('Update wish error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Delete a wish (only by owner)
export const deleteWish = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if wish exists and belongs to user
    const [wishes] = await pool.query(
      'SELECT * FROM wishes WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (wishes.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Wish not found or you do not have permission to delete it' 
      });
    }

    await pool.query('DELETE FROM wishes WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Wish deleted successfully'
    });

  } catch (error) {
    console.error('Delete wish error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Approve a wish (admin only)
export const approveWish = async (req, res) => {
  try {
    const { id } = req.params;
    const adminId = req.user.id;

    // Check if wish exists
    const [wishes] = await pool.query('SELECT * FROM wishes WHERE id = ?', [id]);

    if (wishes.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Wish not found' 
      });
    }

    await pool.query(
      'UPDATE wishes SET is_approved = 1, approved_by = ? WHERE id = ?',
      [adminId, id]
    );

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id) VALUES (?, ?, ?, ?)',
      [adminId, 'approve_wish', 'wish', id]
    );

    // Get updated wish
    const [updatedWishes] = await pool.query(
      `SELECT w.*, u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM wishes w 
       JOIN users u ON w.user_id = u.id 
       LEFT JOIN users approver ON w.approved_by = approver.id
       WHERE w.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Wish approved successfully',
      data: updatedWishes[0]
    });

  } catch (error) {
    console.error('Approve wish error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Reject a wish (admin only) — xóa luôn khỏi DB
export const rejectWish = async (req, res) => {
  try {
    const { id } = req.params;
    const adminId = req.user.id;

    const [wishes] = await pool.query('SELECT * FROM wishes WHERE id = ?', [id]);
    if (wishes.length === 0) {
      return res.status(404).json({ success: false, message: 'Wish not found' });
    }

    await pool.query('DELETE FROM wishes WHERE id = ?', [id]);

    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id) VALUES (?, ?, ?, ?)',
      [adminId, 'reject_wish', 'wish', id]
    );

    res.json({ success: true, message: 'Wish rejected and deleted' });
  } catch (error) {
    console.error('Reject wish error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get pending wishes (admin only)
export const getPendingWishes = async (req, res) => {
  try {
    const [wishes] = await pool.query(
      `SELECT w.*, u.username, u.full_name, u.avatar_url 
       FROM wishes w 
       JOIN users u ON w.user_id = u.id 
       WHERE w.is_approved = 0
       ORDER BY w.created_at DESC`
    );

    res.json({
      success: true,
      data: wishes
    });

  } catch (error) {
    console.error('Get pending wishes error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// ─── Wish Likes ───────────────────────────────────────────────────────────

export const toggleWishLike = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    // Ensure table exists (create on first use)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS wish_likes (
        id INT NOT NULL AUTO_INCREMENT,
        wish_id INT NOT NULL,
        user_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY unique_wish_like (wish_id, user_id),
        FOREIGN KEY (wish_id) REFERENCES wishes(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
    `);

    const [existing] = await pool.query(
      'SELECT id FROM wish_likes WHERE wish_id = ? AND user_id = ?',
      [id, user_id]
    );

    if (existing.length > 0) {
      await pool.query('DELETE FROM wish_likes WHERE wish_id = ? AND user_id = ?', [id, user_id]);
    } else {
      await pool.query('INSERT INTO wish_likes (wish_id, user_id) VALUES (?, ?)', [id, user_id]);
    }

    const [countResult] = await pool.query(
      'SELECT COUNT(*) as total FROM wish_likes WHERE wish_id = ?', [id]
    );

    res.json({
      success: true,
      liked: existing.length === 0,
      total_likes: countResult[0].total,
    });
  } catch (error) {
    console.error('Toggle wish like error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
