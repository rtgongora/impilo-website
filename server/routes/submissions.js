import express from 'express';
import { Submission } from '../models/Submission.js';
import { requireAuth } from '../middleware/auth.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

// Rate limiting for form submissions (prevent spam)
const submissionRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: 'Too many submissions from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * @swagger
 * /api/submissions:
 *   post:
 *     summary: Submit a new Community of Practice application
 *     tags: [Public]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Submission'
 *           example:
 *             fullName: "John Doe"
 *             email: "john@example.com"
 *             phone: "+263771234567"
 *             organization: "Example Hospital"
 *             position: "Doctor"
 *             membershipCategory: "enduser"
 *             areasOfInterest: "Healthcare technology, EHR systems"
 *     responses:
 *       201:
 *         description: Submission created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 submission:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     submittedAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       429:
 *         description: Too many requests (rate limited)
 *       500:
 *         description: Server error
 */
// POST /api/submissions - Create new submission (public, rate-limited)
router.post('/', submissionRateLimit, async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      organization,
      position,
      membershipCategory,
      areasOfInterest,
    } = req.body;

    // Validation
    if (!fullName || !email || !phone || !organization || !position || !membershipCategory || !areasOfInterest) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Create submission
    const submission = await Submission.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      organization: organization.trim(),
      position: position.trim(),
      membershipCategory,
      areasOfInterest: areasOfInterest.trim(),
    });

    res.status(201).json({
      message: 'Submission received successfully',
      submission: {
        id: submission.id,
        submittedAt: submission.submittedAt,
      },
    });
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ error: 'Error saving submission' });
  }
});

/**
 * @swagger
 * /api/submissions:
 *   get:
 *     summary: Get all submissions (admin only)
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *         description: Items per page
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term
 *     responses:
 *       200:
 *         description: List of submissions
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedSubmissions'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (email not whitelisted)
 *       500:
 *         description: Server error
 */
// GET /api/submissions - Get all submissions (protected, admin only)
router.get('/', requireAuth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const search = req.query.search || '';

    const result = await Submission.findAll(page, limit, search);

    res.json(result);
  } catch (error) {
    console.error('Error fetching submissions:', error);
    res.status(500).json({ error: 'Error fetching submissions' });
  }
});

/**
 * @swagger
 * /api/submissions/{id}:
 *   get:
 *     summary: Get a single submission by ID (admin only)
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Submission ID
 *     responses:
 *       200:
 *         description: Submission details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Submission'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
// GET /api/submissions/:id - Get single submission (protected, admin only)
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid submission ID' });
    }

    const submission = await Submission.findById(id);
    
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }

    res.json(submission);
  } catch (error) {
    console.error('Error fetching submission:', error);
    res.status(500).json({ error: 'Error fetching submission' });
  }
});

export default router;

