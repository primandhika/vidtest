import fs from 'fs/promises';
import path from 'path';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '50mb', 
    },
  },
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', ['POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }

    const { fileName, base64Data, title, description, category } = req.body;

    if (!fileName || !base64Data || !description || !category) {
        return res.status(400).json({ error: 'Missing required video data.' });
    }

    const buffer = Buffer.from(base64Data, 'base64');
    // The video file is saved to the public directory
    const videoFilePath = path.join(process.cwd(), 'public', 'uploads', fileName);
    // The database file is now also in the public directory
    const dbPath = path.join(process.cwd(), 'public', 'data', 'db.json');

    try {
        // 1. Save the video file
        await fs.writeFile(videoFilePath, buffer);

        // 2. Safely read and parse db.json
        let db;
        try {
            const dbRaw = await fs.readFile(dbPath, 'utf-8');
            db = JSON.parse(dbRaw);
            if (!Array.isArray(db.videos)) {
                db.videos = [];
            }
        } catch (readError) {
            console.error("Could not read or parse db.json, initializing a new one.", readError);
            db = { videos: [] };
        }

        // 3. Create new video metadata
        const newVideo = {
            id: Date.now(), 
            title: title || fileName.split('.')[0],
            description,
            category,
            videoUrl: `/uploads/${fileName}`,
            thumbnail: `https://via.placeholder.com/300x150.png?text=${encodeURIComponent(title || 'New Video')}`,
        };
        
        // 4. Prepend new video
        db.videos.unshift(newVideo);

        // 5. Write back to db.json
        await fs.writeFile(dbPath, JSON.stringify(db, null, 2));

        // 6. Respond with the new video object
        res.status(201).json({ message: 'Video added successfully', newVideo });

    } catch (error) {
        console.error('Upload API Error:', error);
        res.status(500).json({ error: 'Internal server error during file upload process.' });
    }
}
