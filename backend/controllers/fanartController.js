import { validationResult } from 'express-validator';
import pool from '../config/database.js';

// Create fanart (user)
export const createFanart = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { title, description, image_url } = req.body;
    const user_id = req.user.id;

    const [result] = await pool.query(
      'INSERT INTO fanarts (user_id, title, description, image_url, status) VALUES (?, ?, ?, ?, ?)',
      [user_id, title || null, description || null, image_url, 'pending']
    );

    const [fanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       WHERE f.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Fanart created successfully. Waiting for admin approval.',
      data: fanarts[0]
    });

  } catch (error) {
    console.error('Create fanart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get all approved fanarts (public)
export const getFanarts = async (req, res) => {
  try {
    const { limit = 50, offset = 0 } = req.query;
    const user_id = req.user ? req.user.id : null;

    const [fanarts] = await pool.query(
      `SELECT f.*,
              u.username, u.full_name, u.avatar_url,
              approver.username as approver_username,
              COUNT(DISTINCT fl.id) as like_count,
              COUNT(DISTINCT fc.id) as comment_count
              ${user_id ? ', MAX(CASE WHEN fl2.user_id = ? THEN 1 ELSE 0 END) as is_liked' : ', 0 as is_liked'}
       FROM fanarts f
       JOIN users u ON f.user_id = u.id
       LEFT JOIN users approver ON f.approved_by = approver.id
       LEFT JOIN fanart_likes fl ON fl.fanart_id = f.id
       LEFT JOIN fanart_comments fc ON fc.fanart_id = f.id
       ${user_id ? 'LEFT JOIN fanart_likes fl2 ON fl2.fanart_id = f.id AND fl2.user_id = ?' : ''}
       WHERE f.status = 'approved'
       GROUP BY f.id
       ORDER BY f.approved_at DESC, f.created_at DESC
       LIMIT ? OFFSET ?`,
      user_id
        ? [user_id, user_id, parseInt(limit), parseInt(offset)]
        : [parseInt(limit), parseInt(offset)]
    );

    const [countResult] = await pool.query(
      "SELECT COUNT(*) as total FROM fanarts WHERE status = 'approved'"
    );

    res.json({
      success: true,
      data: fanarts,
      pagination: { limit: parseInt(limit), offset: parseInt(offset), total: countResult[0].total },
    });
  } catch (error) {
    console.error('Get fanarts error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get user's own fanarts
export const getMyFanarts = async (req, res) => {
  try {
    const user_id = req.user.id;

    const [fanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       LEFT JOIN users approver ON f.approved_by = approver.id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC`,
      [user_id]
    );

    res.json({
      success: true,
      data: fanarts
    });

  } catch (error) {
    console.error('Get my fanarts error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get fanart by ID
export const getFanartById = async (req, res) => {
  try {
    const { id } = req.params;

    const [fanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       LEFT JOIN users approver ON f.approved_by = approver.id
       WHERE f.id = ?`,
      [id]
    );

    if (fanarts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Fanart not found' 
      });
    }

    const fanart = fanarts[0];

    // Check permission: only approved fanarts are public, or owner can see their own
    if (fanart.status !== 'approved' && (!req.user || fanart.user_id !== req.user.id)) {
      return res.status(403).json({ 
        success: false, 
        message: 'You do not have permission to view this fanart' 
      });
    }

    res.json({
      success: true,
      data: fanart
    });

  } catch (error) {
    console.error('Get fanart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Update fanart (only by owner, only if pending)
export const updateFanart = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, image_url } = req.body;
    const user_id = req.user.id;

    // Check if fanart exists and belongs to user
    const [fanarts] = await pool.query(
      'SELECT * FROM fanarts WHERE id = ? AND user_id = ?',
      [id, user_id]
    );

    if (fanarts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Fanart not found or you do not have permission to update it' 
      });
    }

    const fanart = fanarts[0];

    // Only allow update if status is pending
    if (fanart.status !== 'pending') {
      return res.status(400).json({ 
        success: false, 
        message: 'Cannot update fanart that has been approved or rejected' 
      });
    }

    const updates = [];
    const values = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      values.push(description);
    }
    if (image_url !== undefined) {
      updates.push('image_url = ?');
      values.push(image_url);
    }

    if (updates.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No fields to update' 
      });
    }

    values.push(id);

    await pool.query(
      `UPDATE fanarts SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    // Get updated fanart
    const [updatedFanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       WHERE f.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Fanart updated successfully',
      data: updatedFanarts[0]
    });

  } catch (error) {
    console.error('Update fanart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Delete fanart (only by owner)
export const deleteFanart = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    // Check if fanart exists and belongs to user
    const [fanarts] = await pool.query(
      'SELECT * FROM fanarts WHERE id = ? AND user_id = ?',
      [id, user_id]
    );

    if (fanarts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Fanart not found or you do not have permission to delete it' 
      });
    }

    await pool.query('DELETE FROM fanarts WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Fanart deleted successfully'
    });

  } catch (error) {
    console.error('Delete fanart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get pending fanarts (admin only)
export const getPendingFanarts = async (req, res) => {
  try {
    const [fanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       WHERE f.status = 'pending'
       ORDER BY f.created_at ASC`
    );

    res.json({
      success: true,
      data: fanarts
    });

  } catch (error) {
    console.error('Get pending fanarts error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Approve fanart (admin only)
export const approveFanart = async (req, res) => {
  try {
    const { id } = req.params;
    const admin_id = req.user.id;

    // Check if fanart exists
    const [fanarts] = await pool.query('SELECT * FROM fanarts WHERE id = ?', [id]);

    if (fanarts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Fanart not found' 
      });
    }

    await pool.query(
      "UPDATE fanarts SET status = 'approved', approved_by = ?, approved_at = NOW() WHERE id = ?",
      [admin_id, id]
    );

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id) VALUES (?, ?, ?, ?)',
      [admin_id, 'approve_fanart', 'fanart', id]
    );

    // Get updated fanart
    const [updatedFanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       LEFT JOIN users approver ON f.approved_by = approver.id
       WHERE f.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Fanart approved successfully',
      data: updatedFanarts[0]
    });

  } catch (error) {
    console.error('Approve fanart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Reject fanart (admin only)
export const rejectFanart = async (req, res) => {
  try {
    const { id } = req.params;
    const admin_id = req.user.id;

    // Check if fanart exists
    const [fanarts] = await pool.query('SELECT * FROM fanarts WHERE id = ?', [id]);

    if (fanarts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Fanart not found' 
      });
    }

    await pool.query(
      "UPDATE fanarts SET status = 'rejected', approved_by = ?, approved_at = NOW() WHERE id = ?",
      [admin_id, id]
    );

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id) VALUES (?, ?, ?, ?)',
      [admin_id, 'reject_fanart', 'fanart', id]
    );

    res.json({
      success: true,
      message: 'Fanart rejected successfully'
    });

  } catch (error) {
    console.error('Reject fanart error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// ─── Likes ────────────────────────────────────────────────────────────────

// Toggle like (like nếu chưa like, unlike nếu đã like)
export const toggleLike = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const [existing] = await pool.query(
      'SELECT id FROM fanart_likes WHERE fanart_id = ? AND user_id = ?',
      [id, user_id]
    );

    if (existing.length > 0) {
      await pool.query('DELETE FROM fanart_likes WHERE fanart_id = ? AND user_id = ?', [id, user_id]);
    } else {
      await pool.query('INSERT INTO fanart_likes (fanart_id, user_id) VALUES (?, ?)', [id, user_id]);
    }

    const [countResult] = await pool.query(
      'SELECT COUNT(*) as total FROM fanart_likes WHERE fanart_id = ?', [id]
    );

    res.json({
      success: true,
      liked: existing.length === 0,
      total_likes: countResult[0].total,
    });
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Lấy trạng thái like + tổng like của một fanart
export const getLikes = async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user ? req.user.id : null;

    const [countResult] = await pool.query(
      'SELECT COUNT(*) as total FROM fanart_likes WHERE fanart_id = ?', [id]
    );

    let liked = false;
    if (user_id) {
      const [existing] = await pool.query(
        'SELECT id FROM fanart_likes WHERE fanart_id = ? AND user_id = ?', [id, user_id]
      );
      liked = existing.length > 0;
    }

    res.json({ success: true, total_likes: countResult[0].total, liked });
  } catch (error) {
    console.error('Get likes error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ─── Comments ─────────────────────────────────────────────────────────────

// Lấy tất cả comments của một fanart
export const getComments = async (req, res) => {
  try {
    const { id } = req.params;

    const [comments] = await pool.query(
      `SELECT fc.id, fc.content, fc.created_at,
              u.id as user_id, u.username, u.full_name, u.avatar_url
       FROM fanart_comments fc
       JOIN users u ON fc.user_id = u.id
       WHERE fc.fanart_id = ?
       ORDER BY fc.created_at ASC`,
      [id]
    );

    res.json({ success: true, data: comments });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Thêm comment
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const user_id = req.user.id;

    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Content is required' });
    }

    const [result] = await pool.query(
      'INSERT INTO fanart_comments (fanart_id, user_id, content) VALUES (?, ?, ?)',
      [id, user_id, content.trim()]
    );

    const [comments] = await pool.query(
      `SELECT fc.id, fc.content, fc.created_at,
              u.id as user_id, u.username, u.full_name, u.avatar_url
       FROM fanart_comments fc
       JOIN users u ON fc.user_id = u.id
       WHERE fc.id = ?`,
      [result.insertId]
    );

    res.status(201).json({ success: true, data: comments[0] });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Xóa comment (chủ comment hoặc admin)
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const user_id = req.user.id;
    const role = req.user.role;

    const [comments] = await pool.query('SELECT * FROM fanart_comments WHERE id = ?', [commentId]);
    if (comments.length === 0) {
      return res.status(404).json({ success: false, message: 'Comment not found' });
    }

    if (comments[0].user_id !== user_id && role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Permission denied' });
    }

    await pool.query('DELETE FROM fanart_comments WHERE id = ?', [commentId]);
    res.json({ success: true, message: 'Comment deleted' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
