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

    const [fanarts] = await pool.query(
      `SELECT f.*, 
              u.username, u.full_name, u.avatar_url,
              approver.username as approver_username
       FROM fanarts f 
       JOIN users u ON f.user_id = u.id
       LEFT JOIN users approver ON f.approved_by = approver.id
       WHERE f.status = 'approved'
       ORDER BY f.approved_at DESC, f.created_at DESC
       LIMIT ? OFFSET ?`,
      [parseInt(limit), parseInt(offset)]
    );

    const [countResult] = await pool.query(
      "SELECT COUNT(*) as total FROM fanarts WHERE status = 'approved'"
    );

    res.json({
      success: true,
      data: fanarts,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: countResult[0].total
      }
    });

  } catch (error) {
    console.error('Get fanarts error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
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
