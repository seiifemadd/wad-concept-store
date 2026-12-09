// routes/team.js — PART 5 · Home & team pages
//
//   GET /api/team   the team members shown on the Team page

const express = require('express');
const { team } = require('../data/store');

const router = express.Router();

router.get('/', (req, res) => res.json(team));

module.exports = router;
