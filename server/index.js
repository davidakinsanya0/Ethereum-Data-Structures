const express = require('express');
const verifyProof = require('../utils/verifyProof');
const niceList = require('../utils/niceList');
const MerkleTree = require('../utils/MerkleTree');

const port = 1225;

const app = express();
app.use(express.json());

const merkle = new MerkleTree(niceList);
const MERKLE_ROOT = merkle.getRoot();

app.post('/gift', (req, res) => {
  const body = req.body;

  const index = niceList.findIndex(n => n === body.name);
  const proof = merkle.getProof(index);
  const isInTheList = verifyProof(proof, body.name, MERKLE_ROOT);

  if(isInTheList) {
    res.send(`${body.name}, You got a toy robot!`);
  }
  else {
    res.send(`${body.name}, You are not on the list :(`);
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}!`);
});
