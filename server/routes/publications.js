import express from 'express';
import { Publication } from '../models/Publication.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * /api/publications:
 *   get:
 *     summary: Get all publications (public - returns only published and public)
 *     tags: [Publications]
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
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: programme
 *         schema:
 *           type: string
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of published publications
 */
// GET /api/publications - Get published publications (public)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const type = req.query.type || '';
    const programme = req.query.programme || '';
    const year = req.query.year ? parseInt(req.query.year) : null;
    
    // Public API only returns published and public visibility
    const data = await Publication.findAll(page, limit, '', type, programme, year, 'public', true);
    res.json(data);
  } catch (error) {
    console.error('Error fetching publications:', error);
    res.status(500).json({ error: 'Error fetching publications' });
  }
});

/**
 * @swagger
 * /api/publications/{id}:
 *   get:
 *     summary: Get a single publication by ID (public - only if published and public)
 *     tags: [Publications]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Publication details
 *       404:
 *         description: Publication not found
 */
// GET /api/publications/:id - Get single publication (public)
router.get('/:id', async (req, res) => {
  try {
    const publication = await Publication.findById(parseInt(req.params.id));
    
    if (!publication) {
      return res.status(404).json({ error: 'Publication not found' });
    }
    
    // Only return if published and public
    if (!publication.published || publication.visibility !== 'public') {
      return res.status(404).json({ error: 'Publication not found' });
    }
    
    res.json(publication);
  } catch (error) {
    console.error('Error fetching publication:', error);
    res.status(500).json({ error: 'Error fetching publication' });
  }
});

// All routes below require authentication
router.use(requireAuth);

/**
 * @swagger
 * /api/publications/admin/all:
 *   get:
 *     summary: Get all publications (admin - includes all)
 *     tags: [Admin Publications]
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
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: programme
 *         schema:
 *           type: string
 *       - in: query
 *         name: year
 *         schema:
 *           type: integer
 *       - in: query
 *         name: visibility
 *         schema:
 *           type: string
 *       - in: query
 *         name: published
 *         schema:
 *           type: boolean
 *     responses:
 *       200:
 *         description: List of publications
 */
// GET /api/publications/admin/all - Get all publications (admin)
router.get('/admin/all', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const search = req.query.search || '';
    const type = req.query.type || '';
    const programme = req.query.programme || '';
    const year = req.query.year ? parseInt(req.query.year) : null;
    const visibility = req.query.visibility || null;
    const published = req.query.published === 'true' ? true : req.query.published === 'false' ? false : null;
    
    const data = await Publication.findAll(page, limit, search, type, programme, year, visibility, published);
    res.json(data);
  } catch (error) {
    console.error('Error fetching publications:', error);
    res.status(500).json({ error: 'Error fetching publications' });
  }
});

/**
 * @swagger
 * /api/publications/admin/{id}:
 *   get:
 *     summary: Get a single publication by ID (admin)
 *     tags: [Admin Publications]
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
 *         description: Publication details
 */
// GET /api/publications/admin/:id - Get single publication (admin)
router.get('/admin/:id', async (req, res) => {
  try {
    const publication = await Publication.findById(parseInt(req.params.id));
    
    if (!publication) {
      return res.status(404).json({ error: 'Publication not found' });
    }
    
    res.json(publication);
  } catch (error) {
    console.error('Error fetching publication:', error);
    res.status(500).json({ error: 'Error fetching publication' });
  }
});

/**
 * @swagger
 * /api/publications/admin:
 *   post:
 *     summary: Create a new publication (admin)
 *     tags: [Admin Publications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *             properties:
 *               title:
 *                 type: string
 *               type:
 *                 type: string
 *               authors:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               programme:
 *                 type: string
 *               keywords:
 *                 type: string
 *               abstract:
 *                 type: string
 *               doi:
 *                 type: string
 *               url:
 *                 type: string
 *               fileUrl:
 *                 type: string
 *               fileName:
 *                 type: string
 *               visibility:
 *                 type: string
 *                 enum: [public, mohcc_only]
 *               published:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Publication created
 */
// POST /api/publications/admin - Create publication (admin)
router.post('/admin', async (req, res) => {
  try {
    const publication = await Publication.create({
      ...req.body,
      createdBy: req.user.email,
    });
    res.status(201).json(publication);
  } catch (error) {
    console.error('Error creating publication:', error);
    res.status(500).json({ error: 'Error creating publication' });
  }
});

/**
 * @swagger
 * /api/publications/admin/{id}:
 *   put:
 *     summary: Update a publication (admin)
 *     tags: [Admin Publications]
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
 *               type:
 *                 type: string
 *               authors:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               programme:
 *                 type: string
 *               keywords:
 *                 type: string
 *               abstract:
 *                 type: string
 *               doi:
 *                 type: string
 *               url:
 *                 type: string
 *               fileUrl:
 *                 type: string
 *               fileName:
 *                 type: string
 *               visibility:
 *                 type: string
 *               published:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Publication updated
 */
// PUT /api/publications/admin/:id - Update publication (admin)
router.put('/admin/:id', async (req, res) => {
  try {
    const publication = await Publication.update(parseInt(req.params.id), {
      ...req.body,
      updatedBy: req.user.email,
    });
    res.json(publication);
  } catch (error) {
    console.error('Error updating publication:', error);
    res.status(500).json({ error: 'Error updating publication' });
  }
});

/**
 * @swagger
 * /api/publications/admin/{id}:
 *   delete:
 *     summary: Delete a publication (admin)
 *     tags: [Admin Publications]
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
 *         description: Publication deleted
 */
// DELETE /api/publications/admin/:id - Delete publication (admin)
router.delete('/admin/:id', async (req, res) => {
  try {
    await Publication.delete(parseInt(req.params.id));
    res.json({ message: 'Publication deleted successfully' });
  } catch (error) {
    console.error('Error deleting publication:', error);
    res.status(500).json({ error: 'Error deleting publication' });
  }
});

export default router;
