import { validationResult } from 'express-validator';
import pool from '../config/database.js';

// Get all posts (admin view)
export const getAllPosts = async (req, res) => {
  try {
    const { limit = 100, offset = 0, search, category } = req.query;

    let query = `
      SELECT p.*, 
             u.username as creator_username, 
             u.full_name as creator_full_name
      FROM posts p 
      JOIN users u ON p.created_by = u.id
      WHERE 1=1
    `;
    const params = [];

    // Category filter
    if (category) {
      query += ` AND p.category = ?`;
      params.push(category);
    }

    // Search filter
    if (search) {
      query += ` AND (p.title LIKE ? OR p.content LIKE ?)`;
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern);
    }

    query += ` ORDER BY p.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [posts] = await pool.query(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM posts p WHERE 1=1';
    const countParams = [];
    
    if (category) {
      countQuery += ' AND p.category = ?';
      countParams.push(category);
    }
    if (search) {
      countQuery += ' AND (p.title LIKE ? OR p.content LIKE ?)';
      const searchPattern = `%${search}%`;
      countParams.push(searchPattern, searchPattern);
    }
    
    const [countResult] = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      data: posts,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: countResult[0].total
      }
    });

  } catch (error) {
    console.error('Get all posts error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get posts by category
export const getPostsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 50, offset = 0 } = req.query;

    const validCategories = ['schedule', 'brand', 'fact', 'gameshow', 'project', 'music'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid category' 
      });
    }

    const [posts] = await pool.query(
      `SELECT p.*, 
              u.username as creator_username, 
              u.full_name as creator_full_name
       FROM posts p 
       JOIN users u ON p.created_by = u.id
       WHERE p.category = ?
       ORDER BY p.event_date DESC, p.created_at DESC
       LIMIT ? OFFSET ?`,
      [category, parseInt(limit), parseInt(offset)]
    );

    const [countResult] = await pool.query(
      'SELECT COUNT(*) as total FROM posts WHERE category = ?',
      [category]
    );

    res.json({
      success: true,
      data: posts,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: countResult[0].total
      }
    });

  } catch (error) {
    console.error('Get posts by category error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get post by ID (admin view)
export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    const [posts] = await pool.query(
      `SELECT p.*, 
              u.username as creator_username, 
              u.full_name as creator_full_name,
              u.avatar_url as creator_avatar_url
       FROM posts p 
       JOIN users u ON p.created_by = u.id
       WHERE p.id = ?`,
      [id]
    );

    if (posts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Post not found' 
      });
    }

    res.json({
      success: true,
      data: posts[0]
    });

  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Create new post (admin)
export const createPost = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { category, title, content, media_url, event_date, external_link } = req.body;
    const created_by = req.user.id;

    const [result] = await pool.query(
      'INSERT INTO posts (category, title, content, media_url, event_date, external_link, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [category, title, content || null, media_url || null, event_date || null, external_link || null, created_by]
    );

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [created_by, 'create_post', 'post', result.insertId, JSON.stringify({ category, title })]
    );

    const [posts] = await pool.query(
      `SELECT p.*, 
              u.username as creator_username, 
              u.full_name as creator_full_name
       FROM posts p 
       JOIN users u ON p.created_by = u.id
       WHERE p.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: posts[0]
    });

  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Update post (admin)
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, title, content, media_url, event_date, external_link } = req.body;

    // Check if post exists
    const [posts] = await pool.query('SELECT * FROM posts WHERE id = ?', [id]);

    if (posts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Post not found' 
      });
    }

    const updates = [];
    const values = [];

    if (category !== undefined) {
      const validCategories = ['schedule', 'brand', 'fact', 'gameshow', 'project', 'music'];
      if (!validCategories.includes(category)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid category' 
        });
      }
      updates.push('category = ?');
      values.push(category);
    }
    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (content !== undefined) {
      updates.push('content = ?');
      values.push(content);
    }
    if (media_url !== undefined) {
      updates.push('media_url = ?');
      values.push(media_url);
    }
    if (event_date !== undefined) {
      updates.push('event_date = ?');
      values.push(event_date);
    }
    if (external_link !== undefined) {
      updates.push('external_link = ?');
      values.push(external_link);
    }

    if (updates.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No fields to update' 
      });
    }

    values.push(id);

    await pool.query(
      `UPDATE posts SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    // Log activity
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'update_post', 'post', id, JSON.stringify({ updates: Object.keys(req.body) })]
    );

    // Get updated post
    const [updatedPosts] = await pool.query(
      `SELECT p.*, 
              u.username as creator_username, 
              u.full_name as creator_full_name
       FROM posts p 
       JOIN users u ON p.created_by = u.id
       WHERE p.id = ?`,
      [id]
    );

    res.json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPosts[0]
    });

  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Delete post (admin)
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if post exists
    const [posts] = await pool.query('SELECT * FROM posts WHERE id = ?', [id]);

    if (posts.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Post not found' 
      });
    }

    // Log activity before deleting
    await pool.query(
      'INSERT INTO activity_log (user_id, action, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, 'delete_post', 'post', id, JSON.stringify({ post: posts[0] })]
    );

    await pool.query('DELETE FROM posts WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });

  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};
