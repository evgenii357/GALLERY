const express = require('express');
const path = require('path');
const sharp = require('sharp');
const uuidv4 = require('uuid/v4');
const fs = require('fs');
const multer = require('multer');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;
const router = express.Router();

app.use(cors());

const upload = multer({
  limits: {
    fileSize: 4 * 1024 * 1024,
  }
});

router.post('/', upload.single('image'), async function (req, res) {
  console.log('uploading'); 

  const imagePath = path.join(__dirname, '/images');
  const fileUpload = new Resize(imagePath);
  if (!req.file) {
    res.status(401).json({error: 'Please provide an image'});
  }
  const filename = await fileUpload.save(req.file.buffer);

  res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Headers', 'origin, content-type, accept');

  return res.status(200).json({ name: filename });
});

router.get('/', async function(req, res) {
  await res.json({hello: true});
});

const imgDir = path.join(__dirname);
app.use(express.static(imgDir));

app.use('/post', router);

app.listen(port, function () {
  !fs.existsSync('./images') && fs.mkdirSync('./images');
    console.log('Server is running on PORT',port);
  });

class Resize {
  constructor(folder) {
    this.folder = folder;
  }
  async save(buffer) {
    const filename = Resize.filename();
    const filepath = this.filepath(filename);

    await sharp(buffer)
      .resize(300, 300, {
        fit: sharp.fit.inside,
        withoutEnlargement: true
      })
      .toFile(filepath);
    
    return filename;
  }
  static filename() {
    return `${uuidv4()}.png`;
  }
  filepath(filename) {
    return path.resolve(`${this.folder}/${filename}`)
  }
}