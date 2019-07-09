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

const upload = multer( {storage: multer.diskStorage(
   {
    destination: function (req, file, cb) {
      cb(null, './images')
    },
    filename: function (req, file, cb) {
        cb(null, `${uuidv4()}.png`);        
    }
   }
)} )

router.post('/', upload.any(), async function (req, res) {
  const imagePath = path.join(__dirname, '/images');
  const fileUpload = new Resize(imagePath);
  
  if (req.files.length === 0) {
    return res.status(401).json({ error: 'NO FILE' });
  }
  const fileName = await fileUpload.save(req.files[0].path);

  res.setHeader('Content-Type', 'application/json');

  return res.status(200).json({ fileName: fileName });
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

console.log('SERVER START11111');