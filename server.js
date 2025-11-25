const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 8000;
const SUB_FILE = path.join(__dirname, 'submissions.json');

app.use(express.json());

// Simple request logger to help diagnose static file requests
app.use((req, res, next) => {
  try { console.log(new Date().toISOString(), req.method, req.url); } catch(e){}
  next();
});

// serve static files from project root
app.use(express.static(__dirname));

// serve static files from project root
app.use(express.static(__dirname));

// Diagnostic: list files in the images folder
app.get('/_listimages', async (req, res) => {
  try {
    const files = await fs.readdir(path.join(__dirname, 'hashtag_images'));
    res.json({ok: true, files});
  } catch (err) {
    res.status(500).json({ok: false, error: err.message});
  }
});

// Diagnostic: check a specific file (size / existence)
app.get('/_filecheck', async (req, res) => {
  const f = req.query.f || 'hashtag_images/000.jpg';
  const target = path.join(__dirname, f);
  try {
    const st = await fs.stat(target);
    res.json({ok: true, file: f, size: st.size, mtime: st.mtime});
  } catch (err) {
    res.status(500).json({ok: false, error: err.message, file: f});
  }
});

app.post('/submit', async (req, res) => {
  try {
    const entry = req.body;
    if(!entry || !entry.link) return res.status(400).json({error:'missing link'});
    let arr = [];
    try {
      const raw = await fs.readFile(SUB_FILE, 'utf8');
      arr = JSON.parse(raw);
      if(!Array.isArray(arr)) arr = [];
    } catch(e){ }
    arr.push(entry);
    await fs.writeFile(SUB_FILE, JSON.stringify(arr, null, 2), 'utf8');
    res.json({ok:true});
  } catch(err){
    console.error('submit error', err);
    res.status(500).json({error:'server error'});
  }
});

app.get('/submissions', async (req, res) => {
  try {
    const raw = await fs.readFile(SUB_FILE, 'utf8');
    res.type('application/json').send(raw);
  } catch(e){
    res.json([]);
  }
});

// Upload endpoint for header image (multipart/form-data)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, __dirname),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.png';
    cb(null, 'header-image' + ext);
  }
});
const upload = multer({ storage });

app.post('/upload-header', upload.single('header'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send('No file uploaded');
    // Optionally remove previous svg/png variants (keep latest)
    const files = await fs.readdir(__dirname);
    for (const f of files) {
      if (f.startsWith('header-image.') && f !== req.file.filename) {
        try { await fs.unlink(path.join(__dirname, f)); } catch(e){}
      }
    }
    // Successful upload — redirect back to homepage so the header refreshes
    res.redirect('/');
  } catch (err) {
    console.error('upload-header error', err);
    res.status(500).send('server error');
  }
});

// Serve latest header image via a stable path '/header-image'
app.get('/header-image', async (req, res) => {
  try {
    const files = await fs.readdir(__dirname);
    // find files that start with header-image. (keep extension)
    const cand = files.find(f => f.toLowerCase().startsWith('header-image.')) || files.find(f => f === 'header-image');
    if (!cand) return res.status(404).send('no header image');
    const full = path.join(__dirname, cand);
    const ext = path.extname(cand).toLowerCase();
    const mime = ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.svg' ? 'image/svg+xml' : 'application/octet-stream';
    res.setHeader('Content-Type', mime);
    // Avoid aggressive caching so uploads appear immediately
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    const stream = require('fs').createReadStream(full);
    stream.pipe(res);
    stream.on('error', () => res.status(500).end());
  } catch (err) {
    console.error('header-image serve error', err);
    res.status(500).send('server error');
  }
});

function startServer(port) {
  const host = '127.0.0.1';
  const server = app.listen(port, host, () => {
    console.log(`Server listening on http://${host}:${port}`);
    try { require('fs').writeFileSync(require('path').join(__dirname,'server-port.txt'), String(port)); } catch(e){}
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn('Port ' + port + ' in use, trying ' + (port + 1) + '...');
      // try next port
      startServer(port + 1);
    } else {
      console.error('Server error', err);
      process.exit(1);
    }
  });
}

startServer(Number(PORT));
