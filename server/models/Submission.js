import prisma from '../config/database.js';

export const Submission = {
  // Create a new submission
  create: async (data) => {
    const {
      fullName,
      email,
      phone,
      organization,
      position,
      membershipCategory,
      areasOfInterest,
    } = data;

    return await prisma.copSubmission.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        organization: organization.trim(),
        position: position.trim(),
        membershipCategory,
        areasOfInterest: areasOfInterest.trim(),
      },
    });
  },

  // Get all submissions with pagination
  findAll: async (page = 1, limit = 50, search = '') => {
    const offset = (page - 1) * limit;
    
    const where = search
      ? {
          OR: [
            { fullName: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
            { organization: { contains: search, mode: 'insensitive' } },
            { position: { contains: search, mode: 'insensitive' } },
            { membershipCategory: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [submissions, total] = await Promise.all([
      prisma.copSubmission.findMany({
        where,
        orderBy: { submittedAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      prisma.copSubmission.count({ where }),
    ]);

    return {
      submissions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  // Get a single submission by ID
  findById: async (id) => {
    return await prisma.copSubmission.findUnique({
      where: { id: parseInt(id) },
    });
  },

  // Get total count
  count: async () => {
    return await prisma.copSubmission.count();
  },
};
