const express = require('express');
const multer = require('multer');
const path = require('path');
const uploadController = require('./controllers/uploadController');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

const upload = multer({ dest: 'uploads/' });

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/upload', upload.single('csvfile'), uploadController.uploadCSV);

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
