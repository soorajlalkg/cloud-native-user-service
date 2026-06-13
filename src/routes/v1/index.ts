import { Router } from 'express';

import authRoute from './authRoutes';
import userRoute from  './userRoute';
import uploadRoute from  './uploadRoute';

const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

router.use('/auth', authRoute);
router.use('/users', userRoute);
router.use('/upload', uploadRoute);

export default router;
