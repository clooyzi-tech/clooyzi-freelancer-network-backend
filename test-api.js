const http = require('http');

const dummyData = {
  fullName: "Michael Chen",
  email: "michael.chen@techsolutions.com",
  age: "34",
  whatsapp: "9876543210", 
  location: "Austin, Texas",
  currentCompany: "NextGen Software",
  currentRole: "Senior Tech Lead", 
  yearsExperience: "5-10 years",
  industry: "Technology",
  existingClients: "Yes", 
  clientCount: "12",
  annualIncome: "120000",
  softwareInterest: "Very High", 
  clientProblems: "Many of my clients struggle with legacy system integration and slow database query times. They need modern web apps.",
  potentialClients: "5",
  leadGenMethod: "Referrals", 
  comfortableSales: "Somewhat",
  motivation: "Revenue Growth",
  revenueGoal: "250000", 
  launchTimeline: "1-3 months",
  setupBudget: "$10K-$50K"
};

const makeRequest = (options, postData = null) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(data) }));
    });
    req.on('error', e => reject(e));
    if (postData) req.write(JSON.stringify(postData));
    req.end();
  });
};

async function runTest() {
  console.log("--- STARTING API TESTS ---");
  
  // 1. POST /api/partners
  console.log("\n1. Testing POST /api/partners (Submitting Form)");
  const postRes = await makeRequest({
    hostname: 'localhost', port: 5000, path: '/api/partners', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, dummyData);
  console.log(`Status: ${postRes.status}`);
  console.log(`Saved ID: ${postRes.data._id}`);

  // 2. POST /api/admin/login
  console.log("\n2. Testing POST /api/admin/login (Admin Login)");
  const loginRes = await makeRequest({
    hostname: 'localhost', port: 5000, path: '/api/admin/login', method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { email: 'admin@clooyzi.com', password: 'admin123' });
  console.log(`Status: ${loginRes.status}`);
  const token = loginRes.data.token;
  console.log(`Token received: ${token ? 'YES' : 'NO'}`);

  // 3. GET /api/partners
  if (token) {
    console.log("\n3. Testing GET /api/partners (Fetching data for Dashboard)");
    const getRes = await makeRequest({
      hostname: 'localhost', port: 5000, path: '/api/partners', method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log(`Status: ${getRes.status}`);
    console.log(`Total partners fetched: ${getRes.data.length}`);
    console.log("First partner name: " + (getRes.data[0] ? getRes.data[0].fullName : 'N/A'));
  }

  console.log("\n--- API TESTS COMPLETED ---");
}

runTest();
