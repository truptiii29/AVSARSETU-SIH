const express = require('express');
const router = express.Router();
const { User, Internship, Application, ChatMessage, Skill } = require('../models');

// User routes
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-__v');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Internship routes
router.get('/internships', async (req, res) => {
  try {
    const internships = await Internship.find().populate('postedBy', 'name email').select('-__v');
    res.json(internships);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/internships', async (req, res) => {
  try {
    const internship = new Internship(req.body);
    await internship.save();
    res.status(201).json(internship);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/internships/:id', async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id).populate('postedBy', 'name email');
    if (!internship) return res.status(404).json({ error: 'Internship not found' });
    res.json(internship);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Application routes
router.get('/applications', async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('studentId', 'name email')
      .populate('internshipId', 'title company')
      .select('-__v');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/applications', async (req, res) => {
  try {
    const application = new Application(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Chat routes
router.get('/chat/:userId', async (req, res) => {
  try {
    const messages = await ChatMessage.find({
      $or: [
        { senderId: req.params.userId },
        { receiverId: req.params.userId }
      ]
    })
    .populate('senderId', 'name')
    .populate('receiverId', 'name')
    .sort({ timestamp: 1 })
    .select('-__v');
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/chat', async (req, res) => {
  try {
    const message = new ChatMessage(req.body);
    await message.save();

    // Auto-translate message if language is not English
    if (message.language !== 'en') {
      message.translatedMessage = await translateMessage(message.message, message.language, 'en');
      await message.save();
    }

    res.status(201).json(message);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Skill routes
router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find().select('-__v');
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/skills', async (req, res) => {
  try {
    const skill = new Skill(req.body);
    await skill.save();
    res.status(201).json(skill);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Translation helper function (mock implementation)
async function translateMessage(text, fromLang, toLang) {
  // In a real implementation, you would use Google Translate API or similar
  // For now, we'll return a mock translation
  const translations = {
    'hi': { 'Hello': 'नमस्ते', 'How are you?': 'आप कैसे हैं?', 'Thank you': 'धन्यवाद' },
    'es': { 'Hello': 'Hola', 'How are you?': '¿Cómo estás?', 'Thank you': 'Gracias' },
    'fr': { 'Hello': 'Bonjour', 'How are you?': 'Comment ça va?', 'Thank you': 'Merci' }
  };

  if (translations[fromLang] && translations[fromLang][text]) {
    return translations[fromLang][text];
  }

  // Return original text if no translation found
  return text + ` (translated from ${fromLang} to ${toLang})`;
}

module.exports = router;