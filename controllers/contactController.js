const path = require('path'); // ✅ Add this line

exports.getContact = (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
};
