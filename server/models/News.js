import prisma from '../config/database.js';

export const News = {
  // Create a new news item
  create: async (data) => {
    return await prisma.news.create({
      data: {
        title: data.title,
        summary: data.summary,
        content: data.content,
        category: data.category,
        tags: data.tags || null,
        attachments: data.attachments || null,
        imageUrl: data.imageUrl || null,
        imageAlt: data.imageAlt || null,
        status: data.status || 'draft',
        published: data.published || false,
        publishedAt: data.published ? new Date() : null,
        createdBy: data.createdBy || null,
      },
    });
  },

  // Get all news items with pagination and filters
  findAll: async (page = 1, limit = 50, search = '', category = '', tag = '', published = null, status = null) => {
    const offset = (page - 1) * limit;
    const where = {
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { summary: { contains: search, mode: 'insensitive' } },
          { content: { contains: search, mode: 'insensitive' } },
          { tags: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(category && { category }),
      ...(tag && { tags: { contains: tag, mode: 'insensitive' } }),
      ...(status && { status }),
      ...(published !== null && { published }),
    };

    const news = await prisma.news.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: offset,
      take: limit,
    });

    const total = await prisma.news.count({ where });

    return {
      news,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  // Get a single news item by ID
  findById: async (id) => {
    return await prisma.news.findUnique({
      where: { id },
    });
  },

  // Update a news item
  update: async (id, data) => {
    return await prisma.news.update({
      where: { id },
      data: {
        title: data.title,
        summary: data.summary,
        content: data.content,
        category: data.category,
        tags: data.tags !== undefined ? data.tags : undefined,
        attachments: data.attachments !== undefined ? data.attachments : undefined,
        imageUrl: data.imageUrl !== undefined ? data.imageUrl : undefined,
        imageAlt: data.imageAlt !== undefined ? data.imageAlt : undefined,
        status: data.status !== undefined ? data.status : undefined,
        published: data.published !== undefined ? data.published : undefined,
        publishedAt: data.published === true ? new Date() : data.published === false ? null : undefined,
        updatedBy: data.updatedBy || null,
      },
    });
  },

  // Delete a news item
  delete: async (id) => {
    return await prisma.news.delete({
      where: { id },
    });
  },

  // Get published news items (for public API)
  findPublished: async (limit = 10) => {
    return await prisma.news.findMany({
      where: {
        published: true,
        publishedAt: { not: null },
      },
      orderBy: { publishedAt: 'desc' },
      take: limit,
    });
  },
};

