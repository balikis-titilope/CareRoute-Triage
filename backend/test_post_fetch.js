async function test() {
  try {
    const res = await fetch('http://localhost:4000/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patient_name: 'Test Agent',
        email: 'agent@test.com',
        raw_responses: {
          "What brings you here?": "I am feeling very anxious and cannot sleep.",
          "Duration": "2 weeks"
        }
      })
    });
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Success:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
