const path = require('path');

exports.getAbout = (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'about.html'));
};