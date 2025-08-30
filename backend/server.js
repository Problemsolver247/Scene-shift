const express = require('express');
const multer = require('multer');
const fetch = require('node-fetch');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const upload = multer({ dest: 'uploads/' });

// POST /api/process -> calls remove.bg (or PhotoRoom API)
app.post('/api/process', upload.single('image'), async (req, res) => {
  try {
    const preset = req.body.preset || 'studio';
    const filePath = req.file.path;
    const apiKey = process.env.REMOVE_BG_KEY;

    const r = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: { 'X-Api-Key': apiKey },
      body: (() => {
        const fd = new (require('form-data'))();
        fd.append('image_file', fs.createReadStream(filePath));
        fd.append('size', 'auto');
        return fd;
      })()
    });

    if (!r.ok) {
      console.error('remove.bg failed', await r.text());
      return res.status(500).json({ error: 'bg removal failed' });
    }

    const buffer = await r.buffer();
    const outFile = `${Date.now()}_cutout.png`;
    const outPath = path.join(__dirname, 'public', outFile);
    fs.writeFileSync(outPath, buffer);

    const publicUrl = `/static/${outFile}`;
    res.json({ url: publicUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.use('/static', express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`SceneShift backend running on :${PORT}`));
