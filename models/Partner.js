const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  age: String,
  whatsapp: String,
  location: String,
  currentCompany: String,
  currentRole: String,
  yearsExperience: String,
  industry: String,
  existingClients: String,
  clientCount: String,
  annualIncome: String,
  softwareInterest: String,
  clientProblems: String,
  potentialClients: String,
  leadGenMethod: String,
  comfortableSales: String,
  motivation: String,
  revenueGoal: String,
  launchTimeline: String,
  setupBudget: String,
  adminStatus: { type: String, default: 'Interested' },
  adminComment: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Partner', partnerSchema);
