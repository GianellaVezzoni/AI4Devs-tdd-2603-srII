import { PrismaClient } from '@prisma/client';
import { addCandidate } from '../application/services/candidateService';
import { validateCandidateData } from '../application/validator';

// Obtain the shared mock instance created by the global jest.setup.ts mock
const prismaMock = new PrismaClient() as any;

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

const validCandidate = () => ({
  firstName: 'Ana',
  lastName: 'García',
  email: 'ana.garcia@example.com',
});

const validCandidateFull = () => ({
  firstName: 'Ana',
  lastName: 'García',
  email: 'ana.garcia@example.com',
  phone: '612345678',
  address: 'Calle Mayor 1',
  educations: [
    {
      institution: 'Universidad de Madrid',
      title: 'Ingeniería Informática',
      startDate: '2015-09-01',
      endDate: '2019-06-30',
    },
  ],
  workExperiences: [
    {
      company: 'Acme Corp',
      position: 'Developer',
      description: 'Full stack developer',
      startDate: '2020-01-01',
    },
  ],
  cv: { filePath: '/uploads/cv.pdf', fileType: 'pdf' },
});

beforeEach(() => {
  jest.clearAllMocks();
});

// ─────────────────────────────────────────────────────────────────────────────
// Group 1 — Input Validation (validateCandidateData)
// ─────────────────────────────────────────────────────────────────────────────

describe('validateCandidateData', () => {
  describe('valid data', () => {
    it('should pass validation with all required fields', () => {
      // Arrange
      const data = validCandidate();

      // Act & Assert
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('should pass validation with all optional fields included', () => {
      // Arrange
      const data = validCandidateFull();

      // Act & Assert
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('should pass if phone is absent', () => {
      // Arrange
      const data = validCandidate();

      // Act & Assert
      expect(() => validateCandidateData(data)).not.toThrow();
    });
  });

  describe('firstName validation', () => {
    it('should throw if firstName is missing', () => {
      // Arrange
      const data = { ...validCandidate(), firstName: undefined };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('should throw if firstName is too short', () => {
      // Arrange
      const data = { ...validCandidate(), firstName: 'A' };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('should throw if firstName contains numbers', () => {
      // Arrange
      const data = { ...validCandidate(), firstName: 'Ana2' };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });
  });

  describe('lastName validation', () => {
    it('should throw if lastName is missing', () => {
      // Arrange
      const data = { ...validCandidate(), lastName: undefined };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });
  });

  describe('email validation', () => {
    it('should throw if email is missing', () => {
      // Arrange
      const data = { ...validCandidate(), email: undefined };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it('should throw if email has invalid format', () => {
      // Arrange
      const data = { ...validCandidate(), email: 'notanemail' };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it('should throw if email has no domain extension', () => {
      // Arrange
      const data = { ...validCandidate(), email: 'user@domain' };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });
  });

  describe('phone validation', () => {
    it('should throw if phone has invalid format', () => {
      // Arrange
      const data = { ...validCandidate(), phone: '12345' };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid phone');
    });

    it('should throw if phone does not start with 6, 7 or 9', () => {
      // Arrange
      const data = { ...validCandidate(), phone: '812345678' };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid phone');
    });
  });

  describe('address validation', () => {
    it('should throw if address exceeds 100 characters', () => {
      // Arrange
      const data = { ...validCandidate(), address: 'A'.repeat(101) };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid address');
    });
  });

  describe('education validation', () => {
    it('should throw if education institution is missing', () => {
      // Arrange
      const data = {
        ...validCandidate(),
        educations: [{ title: 'Engineering', startDate: '2020-01-01' }],
      };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid institution');
    });

    it('should throw if education title is missing', () => {
      // Arrange
      const data = {
        ...validCandidate(),
        educations: [{ institution: 'MIT', startDate: '2020-01-01' }],
      };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid title');
    });

    it('should throw if education startDate has wrong format', () => {
      // Arrange
      const data = {
        ...validCandidate(),
        educations: [{ institution: 'MIT', title: 'CS', startDate: '01-01-2020' }],
      };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid date');
    });
  });

  describe('workExperience validation', () => {
    it('should throw if workExperience company is missing', () => {
      // Arrange
      const data = {
        ...validCandidate(),
        workExperiences: [{ position: 'Developer', startDate: '2020-01-01' }],
      };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid company');
    });

    it('should throw if workExperience position is missing', () => {
      // Arrange
      const data = {
        ...validCandidate(),
        workExperiences: [{ company: 'Acme', startDate: '2020-01-01' }],
      };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid position');
    });
  });

  describe('cv validation', () => {
    it('should throw if cv is missing filePath', () => {
      // Arrange
      const data = { ...validCandidate(), cv: { fileType: 'pdf' } };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid CV data');
    });

    it('should throw if cv filePath is not a string', () => {
      // Arrange
      const data = { ...validCandidate(), cv: { filePath: 123, fileType: 'pdf' } };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid CV data');
    });

    it('should throw if cv fileType is missing', () => {
      // Arrange
      const data = { ...validCandidate(), cv: { filePath: '/uploads/cv.pdf' } };

      // Act & Assert
      expect(() => validateCandidateData(data)).toThrow('Invalid CV data');
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Group 2 — Persistence (addCandidate service)
// ─────────────────────────────────────────────────────────────────────────────

describe('addCandidate', () => {
  describe('successful persistence', () => {
    it('should call prisma.candidate.create with the correct fields', async () => {
      // Arrange
      const data = validCandidate();
      prismaMock.candidate.create.mockResolvedValueOnce({ id: 1, ...data });

      // Act
      await addCandidate(data);

      // Assert
      expect(prismaMock.candidate.create).toHaveBeenCalledTimes(1);
      expect(prismaMock.candidate.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            firstName: 'Ana',
            lastName: 'García',
            email: 'ana.garcia@example.com',
          }),
        })
      );
    });

    it('should return the saved candidate returned by Prisma', async () => {
      // Arrange
      const data = validCandidate();
      const savedRecord = { id: 42, ...data };
      prismaMock.candidate.create.mockResolvedValueOnce(savedRecord);

      // Act
      const result = await addCandidate(data);

      // Assert
      expect(result).toEqual(savedRecord);
    });

    it('should call prisma.education.create for each education entry', async () => {
      // Arrange
      const data = {
        ...validCandidate(),
        educations: [
          { institution: 'Univ A', title: 'CS', startDate: '2015-09-01' },
          { institution: 'Univ B', title: 'MBA', startDate: '2019-09-01' },
        ],
      };
      prismaMock.candidate.create.mockResolvedValueOnce({ id: 5, ...validCandidate() });
      prismaMock.education.create.mockResolvedValue({ id: 1 });

      // Act
      await addCandidate(data);

      // Assert
      expect(prismaMock.education.create).toHaveBeenCalledTimes(2);
      expect(prismaMock.education.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ candidateId: 5 }) })
      );
    });

    it('should call prisma.workExperience.create for each work experience entry', async () => {
      // Arrange
      const data = {
        ...validCandidate(),
        workExperiences: [
          { company: 'Acme', position: 'Dev', startDate: '2020-01-01' },
        ],
      };
      prismaMock.candidate.create.mockResolvedValueOnce({ id: 7, ...validCandidate() });
      prismaMock.workExperience.create.mockResolvedValue({ id: 1 });

      // Act
      await addCandidate(data);

      // Assert
      expect(prismaMock.workExperience.create).toHaveBeenCalledTimes(1);
      expect(prismaMock.workExperience.create).toHaveBeenCalledWith(
        expect.objectContaining({ data: expect.objectContaining({ candidateId: 7 }) })
      );
    });

    it('should call prisma.resume.create when a cv is provided', async () => {
      // Arrange
      const data = {
        ...validCandidate(),
        cv: { filePath: '/uploads/cv.pdf', fileType: 'pdf' },
      };
      prismaMock.candidate.create.mockResolvedValueOnce({ id: 3, ...validCandidate() });
      prismaMock.resume.create.mockResolvedValueOnce({
        id: 1,
        candidateId: 3,
        filePath: '/uploads/cv.pdf',
        fileType: 'pdf',
        uploadDate: new Date(),
      });

      // Act
      await addCandidate(data);

      // Assert
      expect(prismaMock.resume.create).toHaveBeenCalledTimes(1);
      expect(prismaMock.resume.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            candidateId: 3,
            filePath: '/uploads/cv.pdf',
            fileType: 'pdf',
          }),
        })
      );
    });

    it('should not call prisma.education.create if no educations are provided', async () => {
      // Arrange
      const data = validCandidate();
      prismaMock.candidate.create.mockResolvedValueOnce({ id: 1, ...data });

      // Act
      await addCandidate(data);

      // Assert
      expect(prismaMock.education.create).not.toHaveBeenCalled();
    });
  });

  describe('persistence errors', () => {
    it('should throw "The email already exists" when Prisma returns a P2002 error', async () => {
      // Arrange
      const data = validCandidate();
      const prismaError = new Error('Unique constraint failed');
      (prismaError as any).code = 'P2002';
      prismaMock.candidate.create.mockRejectedValueOnce(prismaError);

      // Act & Assert
      await expect(addCandidate(data)).rejects.toThrow('The email already exists in the database');
    });

    it('should re-throw unknown Prisma errors without transforming them', async () => {
      // Arrange
      const data = validCandidate();
      const unknownError = new Error('Database is down');
      (unknownError as any).code = 'P9999';
      prismaMock.candidate.create.mockRejectedValueOnce(unknownError);

      // Act & Assert
      await expect(addCandidate(data)).rejects.toThrow('Database is down');
    });

    it('should not call prisma.candidate.create when validation fails', async () => {
      // Arrange
      const data = { ...validCandidate(), email: 'bad-email' };

      // Act & Assert
      await expect(addCandidate(data)).rejects.toThrow('Invalid email');
      expect(prismaMock.candidate.create).not.toHaveBeenCalled();
    });
  });
});
