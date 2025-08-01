// app.js
const express = require('express');
const app = express();
const PORT = 3000;

// Route หลัก
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Hello World</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            text-align: center; 
            margin-top: 100px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
          }
          h1 { font-size: 3em; }
        </style>
      </head>
      <body>
        <h1>Hello World! 🌍</h1>
        <p>สวัสดีชาวโลก จาก Node.js + Express</p>
      </body>
    </html>
  `);
});

// Route เพิ่มเติม
app.get('/api/hello', (req, res) => {
  res.json({ 
    message: 'Hello World!', 
    timestamp: new Date().toISOString() 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});