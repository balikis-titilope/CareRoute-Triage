const axios = require('axios');

async function test() {
  try {
    const res = await axios.post('http://localhost:4000/api/intake', {
      patient_name: 'Test Agent',
      email: 'agent@test.com',
      raw_responses: {
        "What brings you here?": "I am feeling very anxious and cannot sleep.",
        "Duration": "2 weeks"
      }
    });
    console.log('Success:', res.data);
  } catch (err) {
    console.error('Error:', err.response ? err.response.data : err.message);
  }
}

test();
