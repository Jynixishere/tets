const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.static(path.join(__dirname, '..', 'public')));

app.listen(PORT, () => {
  console.log(`🌐 Chatter web preview running at http://localhost:${PORT}`);
});
