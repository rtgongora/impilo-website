import prisma from '../config/database.js';

export const Publication = {
  // Create a new publication
  create: async (data) => {
    return await prisma.publication.create({
      data: {
        title: data.title,
        type: data.type,
        authors: data.authors || null,
        date: data.date ? new Date(data.date) : null,
        programme: data.programme || null,
        keywords: data.keywords || null,
        abstract: data.abstract || null,
        doi: data.doi || null,
        url: data.url || null,
        fileUrl: data.fileUrl || null,
        fileName: data.fileName || null,
        visibility: data.visibility || 'public',
        published: data.published || false,
        publishedAt: data.published ? new Date() : null,
        createdBy: data.createdBy || null,
      },
    });
  },

  // Get all publications with pagination and filters
  findAll: async (page = 1, limit = 50, search = '', type = '', programme = '', year = null, visibility = null, published = null) => {
    const offset = (page - 1) * limit;
    const where = {
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { abstract: { contains: search, mode: 'insensitive' } },
          { keywords: { contains: search, mode: 'insensitive' } },
          { authors: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(type && { type }),
      ...(programme && { programme: { contains: programme, mode: 'insensitive' } }),
      ...(year && {
        date: {
          gte: new Date(`${year}-01-01`),
          lt: new Date(`${parseInt(year) + 1}-01-01`),
        },
      }),
      ...(visibility && { visibility }),
      ...(published !== null && { published }),
    };

    const publications = await prisma.publication.findMany({
      where,
      orderBy: { date: 'desc' },
      skip: offset,
      take: limit,
    });

    const total = await prisma.publication.count({ where });

    return {
      publications,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  // Get a single publication by ID
  findById: async (id) => {
    return await prisma.publication.findUnique({
      where: { id },
    });
  },

  // Update a publication
  update: async (id, data) => {
    return await prisma.publication.update({
      where: { id },
      data: {
        title: data.title,
        type: data.type,
        authors: data.authors !== undefined ? data.authors : undefined,
        date: data.date ? new Date(data.date) : undefined,
        programme: data.programme !== undefined ? data.programme : undefined,
        keywords: data.keywords !== undefined ? data.keywords : undefined,
        abstract: data.abstract !== undefined ? data.abstract : undefined,
        doi: data.doi !== undefined ? data.doi : undefined,
        url: data.url !== undefined ? data.url : undefined,
        fileUrl: data.fileUrl !== undefined ? data.fileUrl : undefined,
        fileName: data.fileName !== undefined ? data.fileName : undefined,
        visibility: data.visibility || 'public',
        published: data.published !== undefined ? data.published : undefined,
        publishedAt: data.published ? new Date() : undefined,
        updatedBy: data.updatedBy || null,
      },
    });
  },

  // Delete a publication
  delete: async (id) => {
    return await prisma.publication.delete({
      where: { id },
    });
  },

  // Get total count
  count: async () => {
    return await prisma.publication.count();
  },
};

