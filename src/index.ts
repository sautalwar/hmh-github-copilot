import express from 'express';
import { assessmentRoutes } from './routes/assessments';
import { studentRoutes } from './routes/students';
import { scoringRoutes } from './routes/scoring';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/assessments', assessmentRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/scoring', scoringRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`HMH Assessment Platform running on port ${PORT}`);
});

export default app;
