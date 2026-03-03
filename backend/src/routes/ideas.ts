import express from 'express';
import { prisma } from '../lib/prisma';

const router = express.Router();

// Get all ideas (with pagination)
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string;

    const where = category ? { category } : {};

    const ideas = await prisma.idea.findMany({
      where,
      include: { user: { select: { id: true, name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });

    const total = await prisma.idea.count({ where });

    res.json({
      data: ideas,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch ideas' });
  }
});

// Get single idea
router.get('/:id', async (req, res) => {
  try {
    const idea = await prisma.idea.findUnique({
      where: { id: req.params.id },
      include: { user: { select: { id: true, name: true, avatar: true } } },
    });

    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json(idea);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch idea' });
  }
});

// Create idea (requires auth)
router.post('/', async (req, res) => {
  try {
    const { title, description, category, tags, userId } = req.body;

    if (!title || !description || !userId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const idea = await prisma.idea.create({
      data: {
        title,
        description,
        category,
        tags: tags || [],
        userId,
      },
      include: { user: { select: { id: true, name: true, avatar: true } } },
    });

    res.status(201).json(idea);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create idea' });
  }
});

// Upvote idea
router.post('/:id/upvote', async (req, res) => {
  try {
    const idea = await prisma.idea.update({
      where: { id: req.params.id },
      data: { upvotes: { increment: 1 } },
    });

    res.json(idea);
  } catch (error) {
    res.status(500).json({ error: 'Failed to upvote' });
  }
});

// Delete idea
router.delete('/:id', async (req, res) => {
  try {
    await prisma.idea.delete({
      where: { id: req.params.id },
    });

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete idea' });
  }
});

export default router;
