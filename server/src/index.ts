import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { query } from './db';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Interface for Note
interface Note {
    id: number;
    content: string;
    created_at: Date;
}

// GET /api/notes
app.get('/api/notes', async (req, res) => {
    try {
        const result = await query('SELECT * FROM notes ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error('GET /api/notes failed', err);
        res.status(500).json({ error: { code: 'NOTES_FETCH_FAILED', message: 'Failed to fetch notes' } });
    }
});

// POST /api/notes
app.post('/api/notes', async (req, res) => {
    const { content } = req.body;

    if (!content || typeof content !== 'string' || !content.trim()) {
        return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Content is required' } });
    }

    try {
        const result = await query(
            'INSERT INTO notes (content) VALUES ($1) RETURNING *',
            [content]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('POST /api/notes failed', err);
        res.status(500).json({ error: { code: 'NOTE_CREATE_FAILED', message: 'Failed to create note' } });
    }
});

// Initialize DB table if not exists
const initDb = async () => {
    try {
        await query(`
      CREATE TABLE IF NOT EXISTS notes (
        id SERIAL PRIMARY KEY,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log('Database initialized');
    } catch (err) {
        console.error('Failed to initialize database:', err);
    }
};

app.listen(port, async () => {
    await initDb();
    console.log(`Server running at http://localhost:${port}`);
});
