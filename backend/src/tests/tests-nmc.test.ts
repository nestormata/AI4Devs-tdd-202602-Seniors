import * as validatorModule from '../application/validator';
import { ConflictError, ValidationError } from '../application/errors';
import { addCandidate } from '../application/services/candidateService';
import * as candidateServiceModule from '../application/services/candidateService';
import { Candidate } from '../domain/models/Candidate';
import { Education } from '../domain/models/Education';
import { WorkExperience } from '../domain/models/WorkExperience';
import { Resume } from '../domain/models/Resume';
import { addCandidateController } from '../presentation/controllers/candidateController';

const createCandidateData = () => ({
    firstName: 'Ana',
    lastName: 'Garcia',
    email: 'ana@example.com'
});

const createResponse = () => {
    const res: any = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe('tests iniciales de insercion de candidatos', () => {
    beforeEach(() => {
        jest.restoreAllMocks();
    });

    describe('recepcion de datos del formulario', () => {
        it('acepta el body del formulario y devuelve 201 cuando el candidato se inserta', async () => {
            const savedCandidate = { id: 1, ...createCandidateData() };
            const req: any = { body: createCandidateData() };
            const res = createResponse();

            jest.spyOn(candidateServiceModule, 'addCandidate').mockResolvedValue(savedCandidate as any);

            await addCandidateController(req, res);

            expect(candidateServiceModule.addCandidate).toHaveBeenCalledWith(req.body);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(savedCandidate);
        });

        it('devuelve 400 cuando los datos del formulario son invalidos', async () => {
            const req: any = { body: { firstName: 'Ana', email: 'invalid-email' } };
            const res = createResponse();

            jest.spyOn(candidateServiceModule, 'addCandidate').mockRejectedValue(new ValidationError('Invalid email'));

            await addCandidateController(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ message: 'Invalid email' });
        });
    });

    describe('guardado en base de datos', () => {
        it('guarda un candidato simple sin registros hijos', async () => {
            const candidateData = createCandidateData();
            const savedCandidate = { id: 10, ...candidateData };

            const validateSpy = jest.spyOn(validatorModule, 'validateCandidateData').mockImplementation(() => undefined);
            const candidateSaveSpy = jest.spyOn(Candidate.prototype, 'save').mockResolvedValue(savedCandidate as any);
            const educationSaveSpy = jest.spyOn(Education.prototype, 'save').mockResolvedValue({ id: 1 } as any);
            const workExperienceSaveSpy = jest.spyOn(WorkExperience.prototype, 'save').mockResolvedValue({ id: 1 } as any);
            const resumeSaveSpy = jest.spyOn(Resume.prototype, 'save').mockResolvedValue({ id: 1 } as any);

            await expect(addCandidate(candidateData)).resolves.toEqual(savedCandidate);
            expect(validateSpy).toHaveBeenCalledWith(candidateData);
            expect(candidateSaveSpy).toHaveBeenCalledTimes(1);
            expect(educationSaveSpy).not.toHaveBeenCalled();
            expect(workExperienceSaveSpy).not.toHaveBeenCalled();
            expect(resumeSaveSpy).not.toHaveBeenCalled();
        });

        it('guarda educacion, experiencia y cv usando el id del candidato insertado', async () => {
            const candidateData = {
                ...createCandidateData(),
                educations: [{ institution: 'UPM', title: 'CS', startDate: '2020-01-01', endDate: '2021-01-01' }],
                workExperiences: [{ company: 'LTI', position: 'Dev', description: 'APIs', startDate: '2021-02-01', endDate: '2022-02-01' }],
                cv: { filePath: '/uploads/cv.pdf', fileType: 'application/pdf' }
            };
            const savedCandidate = { id: 55, ...createCandidateData() };

            jest.spyOn(validatorModule, 'validateCandidateData').mockImplementation(() => undefined);
            jest.spyOn(Candidate.prototype, 'save').mockResolvedValue(savedCandidate as any);
            const educationSaveSpy = jest.spyOn(Education.prototype, 'save').mockImplementation(async function (this: Education) {
                expect(this.candidateId).toBe(55);
                return { id: 1 } as any;
            });
            const workExperienceSaveSpy = jest.spyOn(WorkExperience.prototype, 'save').mockImplementation(async function (this: WorkExperience) {
                expect(this.candidateId).toBe(55);
                return { id: 2 } as any;
            });
            const resumeSaveSpy = jest.spyOn(Resume.prototype, 'save').mockImplementation(async function (this: Resume) {
                expect(this.candidateId).toBe(55);
                return this;
            });

            await expect(addCandidate(candidateData)).resolves.toEqual(savedCandidate);
            expect(educationSaveSpy).toHaveBeenCalledTimes(1);
            expect(workExperienceSaveSpy).toHaveBeenCalledTimes(1);
            expect(resumeSaveSpy).toHaveBeenCalledTimes(1);
        });

        it('traduce el error de email duplicado', async () => {
            jest.spyOn(validatorModule, 'validateCandidateData').mockImplementation(() => undefined);
            jest.spyOn(Candidate.prototype, 'save').mockRejectedValue({ code: 'P2002' });

            await expect(addCandidate(createCandidateData())).rejects.toMatchObject({
                message: 'The email already exists in the database'
            });
            await expect(addCandidate(createCandidateData())).rejects.toBeInstanceOf(ConflictError);
        });
    });
});
