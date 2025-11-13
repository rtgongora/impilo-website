import express from 'express';
import { News } from '../models/News.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/news:
 *   get:
 *     summary: Get all news items (public - returns only published)
 *     tags: [News]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: List of published news items
 */
// GET /api/news - Get published news (public)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const data = await News.findAll(page, limit, '', '', true);
    res.json(data);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Error fetching news' });
  }
});

/**
 * @swagger
 * /api/news/{id}:
 *   get:
 *     summary: Get a single news item by ID (public - only if published)
 *     tags: [News]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: News item
 *       404:
 *         description: News not found
 */
// GET /api/news/:id - Get single news item (public - only if published)
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const newsItem = await News.findById(id);

    if (!newsItem) {
      return res.status(404).json({ error: 'News not found' });
    }

    // Only return if published (for public access)
    if (!newsItem.published) {
      return res.status(404).json({ error: 'News not found' });
    }

    res.json(newsItem);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Error fetching news' });
  }
});

// All routes below require authentication
router.use(requireAuth);

/**
 * @swagger
 * /api/news/admin:
 *   get:
 *     summary: Get all news items (admin - includes unpublished)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: published
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: List of news items
 */
// GET /api/news/admin - Get all news (admin)
router.get('/admin/all', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const search = req.query.search || '';
    const category = req.query.category || '';
    const published = req.query.published !== undefined ? req.query.published === 'true' : null;

    const data = await News.findAll(page, limit, search, category, published);
    res.json(data);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Error fetching news' });
  }
});

/**
 * @swagger
 * /api/news/admin/{id}:
 *   get:
 *     summary: Get a single news item by ID (admin - includes unpublished)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: News item
 *       404:
 *         description: News not found
 */
// GET /api/news/admin/:id - Get single news (admin)
router.get('/admin/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const newsItem = await News.findById(id);

    if (!newsItem) {
      return res.status(404).json({ error: 'News not found' });
    }

    res.json(newsItem);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ error: 'Error fetching news' });
  }
});

/**
 * @swagger
 * /api/news/admin:
 *   post:
 *     summary: Create a new news item (admin only)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, summary, content, category]
 *             properties:
 *               title:
 *                 type: string
 *               summary:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *               imageAlt:
 *                 type: string
 *               published:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: News item created
 *       400:
 *         description: Validation error
 */
// POST /api/news/admin - Create news (admin)
router.post('/admin', async (req, res) => {
  try {
    const { title, summary, content, category, imageUrl, imageAlt, published } = req.body;

    if (!title || !summary || !content || !category) {
      return res.status(400).json({ error: 'Title, summary, content, and category are required' });
    }

    const newsItem = await News.create({
      title,
      summary,
      content,
      category,
      imageUrl,
      imageAlt,
      published: published || false,
      createdBy: req.user.email,
    });

    res.status(201).json(newsItem);
  } catch (error) {
    console.error('Error creating news:', error);
    res.status(500).json({ error: 'Error creating news' });
  }
});

/**
 * @swagger
 * /api/news/admin/{id}:
 *   put:
 *     summary: Update a news item (admin only)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               summary:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *               imageAlt:
 *                 type: string
 *               published:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: News item updated
 *       404:
 *         description: News not found
 */
// PUT /api/news/admin/:id - Update news (admin)
router.put('/admin/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, summary, content, category, imageUrl, imageAlt, published } = req.body;

    const existingNews = await News.findById(id);
    if (!existingNews) {
      return res.status(404).json({ error: 'News not found' });
    }

    const newsItem = await News.update(id, {
      title,
      summary,
      content,
      category,
      imageUrl,
      imageAlt,
      published,
      updatedBy: req.user.email,
    });

    res.json(newsItem);
  } catch (error) {
    console.error('Error updating news:', error);
    res.status(500).json({ error: 'Error updating news' });
  }
});

/**
 * @swagger
 * /api/news/admin/{id}:
 *   delete:
 *     summary: Delete a news item (admin only)
 *     tags: [News]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: News item deleted
 *       404:
 *         description: News not found
 */
// DELETE /api/news/admin/:id - Delete news (admin)
router.delete('/admin/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const existingNews = await News.findById(id);
    if (!existingNews) {
      return res.status(404).json({ error: 'News not found' });
    }

    await News.delete(id);
    res.json({ message: 'News item deleted successfully' });
  } catch (error) {
    console.error('Error deleting news:', error);
    res.status(500).json({ error: 'Error deleting news' });
  }
});

export default router;

