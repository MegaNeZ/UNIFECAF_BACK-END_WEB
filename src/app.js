require('dotenv').config();
const express = require('express');
const cors = require('cors');
const filmeRoutes = require('./routes/filmeRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(filmeRoutes);

app.listen(PORT, () => {
    console.log(`Servidor UniFECAF Flix rodando em http://localhost:${PORT}`);
});