import { validationResult } from 'express-validator';
import pool from '../config/database.js';

// Create a new letter
export const createLetter = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { receiver_id, content, is_public, delivery_date } = req.body;
    const sender_id = req.user.id;

    // Validate receiver exists if provided
    if (receiver_id) {
      const [receivers] = await pool.query(
        'SELECT id FROM users WHERE id = ?',
        [receiver_id]
      );
      if (receivers.length === 0) {
        return res.status(404).json({ 
          success: false, 
          message: 'Receiver not found' 
        });
      }
    }

    const [result] = await pool.query(
      'INSERT INTO letters (sender_id, receiver_id, content, is_public, delivery_date) VALUES (?, ?, ?, ?, ?)',
      [
        sender_id, 
        receiver_id || null, 
        content, 
        is_public !== undefined ? is_public : 0,
        delivery_date || new Date()
      ]
    );

    const [letters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              sender.avatar_url as sender_avatar_url,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name,
              receiver.avatar_url as receiver_avatar_url
       FROM letters l 
       JOIN users sender ON l.sender_id = sender.id 
       LEFT JOIN users receiver ON l.receiver_id = receiver.id
       WHERE l.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Letter created successfully',
      data: letters[0]
    });

  } catch (error) {
    console.error('Create letter error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get all letters (public letters or user's own letters)
export const getLetters = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : null;
    const { type, limit = 50, offset = 0 } = req.query;

    let query = `
      SELECT l.*, 
             sender.username as sender_username, 
             sender.full_name as sender_full_name,
             sender.avatar_url as sender_avatar_url,
             receiver.username as receiver_username,
             receiver.full_name as receiver_full_name,
             receiver.avatar_url as receiver_avatar_url
      FROM letters l 
      JOIN users sender ON l.sender_id = sender.id 
      LEFT JOIN users receiver ON l.receiver_id = receiver.id
      WHERE 1=1
    `;
    const params = [];

    if (type === 'public') {
      // Public letters only
      query += ` AND l.is_public = 1`;
    } else if (type === 'sent' && userId) {
      // Letters sent by user
      query += ` AND l.sender_id = ?`;
      params.push(userId);
    } else if (type === 'received' && userId) {
      // Letters received by user
      query += ` AND l.receiver_id = ?`;
      params.push(userId);
    } else if (userId) {
      // All letters user can see (public + sent + received)
      query += ` AND (l.is_public = 1 OR l.sender_id = ? OR l.receiver_id = ?)`;
      params.push(userId, userId);
    } else {
      // Not logged in, only public letters
      query += ` AND l.is_public = 1`;
    }

    query += ` ORDER BY l.delivery_date DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [letters] = await pool.query(query, params);

    res.json({
      success: true,
      data: letters,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: letters.length
      }
    });

  } catch (error) {
    console.error('Get letters error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get letters sent by current user
export const getMySentLetters = async (req, res) => {
  try {
    const userId = req.user.id;

    const [letters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              sender.avatar_url as sender_avatar_url,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name,
              receiver.avatar_url as receiver_avatar_url
       FROM letters l 
       JOIN users sender ON l.sender_id = sender.id 
       LEFT JOIN users receiver ON l.receiver_id = receiver.id
       WHERE l.sender_id = ?
       ORDER BY l.delivery_date DESC`,
      [userId]
    );

    res.json({
      success: true,
      data: letters
    });

  } catch (error) {
    console.error('Get sent letters error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get letters received by current user
export const getMyReceivedLetters = async (req, res) => {
  try {
    const userId = req.user.id;

    const [letters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              sender.avatar_url as sender_avatar_url,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name,
              receiver.avatar_url as receiver_avatar_url
       FROM letters l 
       JOIN users sender ON l.sender_id = sender.id 
       LEFT JOIN users receiver ON l.receiver_id = receiver.id
       WHERE l.receiver_id = ?
       ORDER BY l.delivery_date DESC`,
      [userId]
    );

    res.json({
      success: true,
      data: letters
    });

  } catch (error) {
    console.error('Get received letters error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get a single letter by ID
export const getLetterById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user ? req.user.id : null;

    const [letters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              sender.avatar_url as sender_avatar_url,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name,
              receiver.avatar_url as receiver_avatar_url
       FROM letters l 
       JOIN users sender ON l.sender_id = sender.id 
       LEFT JOIN users receiver ON l.receiver_id = receiver.id
       WHERE l.id = ?`,
      [id]
    );

    if (letters.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Letter not found' 
      });
    }

    const letter = letters[0];

    // Check permission
    if (!letter.is_public && 
        letter.sender_id !== userId && 
        letter.receiver_id !== userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'You do not have permission to view this letter' 
      });
    }

    // Mark as read if user is receiver
    if (userId && letter.receiver_id === userId && !letter.is_read) {
      await pool.query(
        'UPDATE letters SET is_read = 1 WHERE id = ?',
        [id]
      );
      letter.is_read = 1;
    }

    res.json({
      success: true,
      data: letter
    });

  } catch (error) {
    console.error('Get letter error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Update a letter (only by sender before delivery)
export const updateLetter = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, is_public, delivery_date } = req.body;
    const userId = req.user.id;

    // Check if letter exists and belongs to user
    const [letters] = await pool.query(
      'SELECT * FROM letters WHERE id = ? AND sender_id = ?',
      [id, userId]
    );

    if (letters.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Letter not found or you do not have permission to update it' 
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
    if (delivery_date !== undefined) {
      updates.push('delivery_date = ?');
      values.push(delivery_date);
    }

    if (updates.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No fields to update' 
      });
    }

    values.push(id);

    await pool.query(
      `UPDATE letters SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    // Get updated letter
    const [updatedLetters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              sender.avatar_url as sender_avatar_url,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name,
              receiver.avatar_url as receiver_avatar_url
       FROM letters l 
       JOIN users sender ON l.sender_id = sender.id 
       LEFT JOIN users receiver ON l.receiver_id = receiver.id
       WHERE l.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Letter updated successfully',
      data: updatedLetters[0]
    });

  } catch (error) {
    console.error('Update letter error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Delete a letter (only by sender)
export const deleteLetter = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if letter exists and belongs to user
    const [letters] = await pool.query(
      'SELECT * FROM letters WHERE id = ? AND sender_id = ?',
      [id, userId]
    );

    if (letters.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Letter not found or you do not have permission to delete it' 
      });
    }

    await pool.query('DELETE FROM letters WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Letter deleted successfully'
    });

  } catch (error) {
    console.error('Delete letter error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get unread letters count
export const getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.id;

    const [result] = await pool.query(
      'SELECT COUNT(*) as count FROM letters WHERE receiver_id = ? AND is_read = 0',
      [userId]
    );

    res.json({
      success: true,
      data: {
        unread_count: result[0].count
      }
    });

  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};
