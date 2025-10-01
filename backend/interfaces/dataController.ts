import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const dataRouter = Router();
const repository = new InMemoryRepository();

dataRouter.get('/', async (req, res) => {
    try {
        const data = await repository.getAppData();
        res.json(data);
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});
