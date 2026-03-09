import express from 'express';
const app = express();
const port = 3000;

app.get('/pqrs', (req, res) => {

});

app.get('/pqrs/:id', (req, res) => {

});

app.post('/pqrs', (req, res) => {

});

app.put('/pqrs/:id', (req, res) => {

});

app.delete('/pqrs/:id', (req, res) => {

});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});