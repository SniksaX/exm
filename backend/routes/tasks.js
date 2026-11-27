// backend/routes/tasks.js
/**
 * Récupère toutes les tâches de l'utilisateur connecté.
 * @name GET /api/tasks
 * @function
 * @param {Object} req - Requête Express (req.user.id)
 * @param {Object} res - Réponse Express (Tableau de tâches)
 */

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const logger = require('../config/logger');

router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    logger.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post(
  '/',
  auth,
  [
    body('title').isString().trim().isLength({ min: 1, max: 200 }).escape(),
    body('description').optional().isString().trim().isLength({ max: 1000 }).escape(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description } = req.body;

    try {
      const newTask = new Task({
        title,
        description,
        user: req.user.id,
      });

      const task = await newTask.save();
      res.json(task);
    } catch (err) {
      logger.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

router.put(
  '/:id',
  auth,
  [
    body('title').optional().isString().trim().isLength({ min: 1, max: 200 }).escape(),
    body('description').optional().isString().trim().isLength({ max: 1000 }).escape(),
    body('isCompleted').optional().isBoolean(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, isCompleted } = req.body;

    try {
      let task = await Task.findById(req.params.id);
      if (!task) return res.status(404).json({ msg: 'Task not found' });

      if (task.user.toString() !== req.user.id) {
        return res.status(401).json({ msg: 'Not authorized' });
      }

      const updates = {};
      if (title !== undefined) updates.title = title;
      if (description !== undefined) updates.description = description;
      if (isCompleted !== undefined) updates.isCompleted = isCompleted;

      task = await Task.findByIdAndUpdate(
        req.params.id,
        { $set: updates },
        { new: true }
      );

      res.json(task);
    } catch (err) {
      logger.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

router.delete('/:id', auth, async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });

    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Task removed' });
  } catch (err) {
    logger.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;