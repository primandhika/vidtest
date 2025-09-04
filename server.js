import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const port = 3001; // Run backend on a separate port

// Use CORS to allow requests from the frontend (running on a different port)
app.use(cors());

// Increase the body size limit for JSON and URL-encoded payloads
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// The API endpoint for uploading a video
app.post('/api/upload', async (req, res) => {
    const { fileName, base64Data, title, description, category } = req.body;

    if (!fileName || !base64Data || !title || !description || !category) {
        return res.status(400).json({ error: 'Missing required video data.' });
    }

    const buffer = Buffer.from(base64Data, 'base64');
    const videoFilePath = path.join(process.cwd(), 'public', 'uploads', fileName);
    const dbPath = path.join(process.cwd(), 'public', 'data', 'db.json');

    try {
        // 1. Save the video file
        await fs.writeFile(videoFilePath, buffer);

        // 2. Safely read and update the database file
        let db;
        try {
            const dbRaw = await fs.readFile(dbPath, 'utf-8');
            db = JSON.parse(dbRaw);
            if (!Array.isArray(db.videos)) {
                db.videos = [];
            }
        } catch (readError) {
            db = { videos: [] }; // Initialize if not found or corrupt
        }

        // 3. Create the new video metadata
        const newVideo = {
            id: Date.now(),
            title,
            description,
            category,
            videoUrl: `/uploads/${fileName}`,
            thumbnail: `https://via.placeholder.com/300x150.png?text=${encodeURIComponent(title || 'New Video')}`,
        };

        // 4. Add the new video to the start of the array
        db.videos.unshift(newVideo);

        // 5. Write the updated data back to db.json
        await fs.writeFile(dbPath, JSON.stringify(db, null, 2));

        // 6. Respond with success
        res.status(201).json({ message: 'Video added successfully', newVideo });

    } catch (error) {
        console.error('Server-side Upload Error:', error);
        res.status(500).json({ error: 'Internal server error during file upload.' });
    }
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
