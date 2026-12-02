import express from 'express';
import renderApi from '@api/render-api';

renderApi.auth('rnd_mSkEO5fZclJHBiYaFHhe40OPPCoA');
const app = express();
app.get('/services', (req, res) => {
  renderApi.listServices({ includePreviews: 'true', limit: '20' })
    .then(({ data }) => res.json(data))
    .catch(err => res.status(500).json({ error: err.message }));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});