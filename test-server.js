import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5001/api';

const testEndpoints = async () => {
  console.log('🧪 Testing Fluento Backend...\n');

  // Test health endpoint
  try {
    const healthResponse = await fetch(`${BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
  }

  // Test registration endpoint
  try {
    const testUser = {
      email: 'test@example.com',
      password: 'password123',
      username: 'testuser',
      firstName: 'Test',
      lastName: 'User'
    };

    const registerResponse = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testUser),
    });

    const registerData = await registerResponse.json();
    
    if (registerResponse.ok) {
      console.log('✅ Registration successful:', registerData.user.email);
    } else {
      console.log('⚠️ Registration response:', registerData);
    }
  } catch (error) {
    console.log('❌ Registration test failed:', error.message);
  }

  console.log('\n🎉 Backend test completed!');
};

testEndpoints(); 