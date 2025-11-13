import express from 'express';
import { Whitelist } from '../models/Whitelist.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

/**
 * @swagger
 * /api/admin/whitelist:
 *   get:
 *     summary: Get all whitelisted emails (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of whitelisted emails
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 emails:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/WhitelistedEmail'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
// GET /api/admin/whitelist - Get all whitelisted emails
router.get('/whitelist', async (req, res) => {
  try {
    const emails = await Whitelist.findAll();
    res.json({ emails });
  } catch (error) {
    console.error('Error fetching whitelist:', error);
    res.status(500).json({ error: 'Error fetching whitelist' });
  }
});

/**
 * @swagger
 * /api/admin/whitelist:
 *   post:
 *     summary: Add email to whitelist (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       201:
 *         description: Email added successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email already whitelisted
 */
// POST /api/admin/whitelist - Add email to whitelist
router.post('/whitelist', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const addedBy = req.user.email;
    const whitelistedEmail = await Whitelist.add(email, addedBy);

    res.status(201).json({
      message: 'Email added to whitelist successfully',
      email: whitelistedEmail,
    });
  } catch (error) {
    if (error.message.includes('already whitelisted')) {
      return res.status(409).json({ error: error.message });
    }
    console.error('Error adding to whitelist:', error);
    res.status(500).json({ error: 'Error adding email to whitelist' });
  }
});

/**
 * @swagger
 * /api/admin/whitelist/{email}:
 *   delete:
 *     summary: Remove email from whitelist (admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: Email address to remove
 *     responses:
 *       200:
 *         description: Email removed successfully
 *       404:
 *         description: Email not found in whitelist
 */
// DELETE /api/admin/whitelist/:email - Remove email from whitelist
router.delete('/whitelist/:email', async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const removed = await Whitelist.remove(email);

    if (!removed) {
      return res.status(404).json({ error: 'Email not found in whitelist' });
    }

    res.json({ message: 'Email removed from whitelist successfully' });
  } catch (error) {
    console.error('Error removing from whitelist:', error);
    res.status(500).json({ error: 'Error removing email from whitelist' });
  }
});

export default router;

