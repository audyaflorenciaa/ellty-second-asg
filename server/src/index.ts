import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import nodeRoutes from './routes/node.routes';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors()); 
app.use(express.json()); 

app.use('/api/auth', authRoutes); 
app.use('/api/nodes', nodeRoutes); 

app.get('/api', (req, res) => {
  res.send('Number Tree API is running!');
});

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/number-tree?directConnection=true&serverSelectionTimeoutMS=2000';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });