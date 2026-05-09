import { validationResult } from 'express-validator';
import pool from '../config/database.js';

// Get all letters (admin view)
export const getAllLetters = async (req, res) => {
  try {
    const { limit = 100, offset = 0, search } = req.query;

    let query = `
      SELECT l.*, 
             sender.username as sender_username, 
             sender.full_name as sender_full_name,
             receiver.username as receiver_username,
             receiver.full_name as receiver_full_name
      FROM letters l 
      JOIN users sender ON l.sender_id = sender.id 
      LEFT JOIN users receiver ON l.receiver_id = receiver.id
      WHERE 1=1
    `;
    const params = [];

    // Search filter
    if (search) {
      query += ` AND (l.content LIKE ? OR sender.username LIKE ? OR receiver.username LIKE ?)`;
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
    }

    query += ` ORDER BY l.delivery_date DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [letters] = await pool.query(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM letters l';
    if (search) {
      countQuery += ` JOIN users sender ON l.sender_id = sender.id 
                      LEFT JOIN users receiver ON l.receiver_id = receiver.id
                      WHERE l.content LIKE ? OR sender.username LIKE ? OR receiver.username LIKE ?`;
    }
    const [countResult] = await pool.query(
      countQuery, 
      search ? [`%${search}%`, `%${search}%`, `%${search}%`] : []
    );

    res.json({
      success: true,
      data: letters,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: countResult[0].total
      }
    });

  } catch (error) {
    console.error('Get all letters error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get letter by ID (admin view)
export const getLetterById = async (req, res) => {
  try {
    const { id } = req.params;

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

    res.json({
      success: true,
      data: letters[0]
    });

  } catch (error) {
    console.error('Get letter error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Create new letter (admin)
export const createLetter = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { sender_id, receiver_id, content, is_public, delivery_date } = req.body;

    // Validate sender exists
    const [senders] = await pool.query('SELECT id FROM users WHERE id = ?', [sender_id]);
    if (senders.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Sender not found' 
      });
    }

    // Validate receiver exists if provided
    if (receiver_id) {
      const [receivers] = await pool.query('SELECT id FROM users WHERE id = ?', [receiver_id]);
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

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id) VALUES (?, ?, ?, ?)',
      [req.user.id, 'create_letter', 'letter', result.insertId]
    );

    const [letters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name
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

// Update letter (admin)
export const updateLetter = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, is_public, delivery_date, is_read } = req.body;

    // Check if letter exists
    const [letters] = await pool.query('SELECT * FROM letters WHERE id = ?', [id]);

    if (letters.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Letter not found' 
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
    if (is_read !== undefined) {
      updates.push('is_read = ?');
      values.push(is_read);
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

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'update_letter', 'letter', id, JSON.stringify({ updates: Object.keys(req.body) })]
    );

    // Get updated letter
    const [updatedLetters] = await pool.query(
      `SELECT l.*, 
              sender.username as sender_username, 
              sender.full_name as sender_full_name,
              receiver.username as receiver_username,
              receiver.full_name as receiver_full_name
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

// Delete letter (admin)
export const deleteLetter = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if letter exists
    const [letters] = await pool.query('SELECT * FROM letters WHERE id = ?', [id]);

    if (letters.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Letter not found' 
      });
    }

    // Log activity before deleting
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'delete_letter', 'letter', id, JSON.stringify({ letter: letters[0] })]
    );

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
