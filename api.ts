import axios from 'axios';
import type { DbUser } from '../types';

// Removed dependency on process.env, defaulting to localhost as per spec
const apiClient = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- MOCKED API LOGIC ---
// This logic simulates the Go backend for frontend development.
// In a real application, you would remove this and rely on the actual API calls.

const MOCK_DB = new Map<string, { user: DbUser, pin: string }>();

// --- ACTUAL API FUNCTIONS ---

export const checkUser = async (firebase_uid: string): Promise<{ exists: boolean, user: DbUser | null }> => {
  // MOCK IMPLEMENTATION
  if (MOCK_DB.has(firebase_uid)) {
    return { exists: true, user: MOCK_DB.get(firebase_uid)!.user };
  }
  return { exists: false, user: null };

  /*
  // REAL IMPLEMENTATION
  try {
    const response = await apiClient.post('/api/user/check', { firebase_uid });
    return response.data; // { exists: boolean, user: DbUser | null }
  } catch (error) {
    console.error('Error checking user:', error);
    if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { exists: false, user: null };
    }
    throw error;
  }
  */
};

export const registerUser = async (idToken: string, username: string, pin: string): Promise<{ status: string, user: DbUser }> => {
    // MOCK IMPLEMENTATION
    // This mock doesn't properly decode the idToken, so it uses a mock UID.
    // This will cause checkUser to fail on re-login, but works for first-time registration flow.
    const mockUid = `mock-uid-` + username; // Use username to make it consistent for mocking
    const mockEmail = `user_${username}@example.com`;
    const newUser: DbUser = {
        id: MOCK_DB.size + 1,
        firebase_uid: mockUid,
        username,
        email: mockEmail
    };
    MOCK_DB.set(mockUid, { user: newUser, pin });
    console.log("Mock DB after registration:", MOCK_DB);
    return { status: "success", user: newUser };

  /*
  // REAL IMPLEMENTATION
  try {
    const response = await apiClient.post('/api/auth/register', 
        { username, pin },
        { headers: { Authorization: `Bearer ${idToken}` } }
    );
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
  */
};

export const verifyPin = async (idToken: string, pin: string): Promise<{ valid: boolean }> => {
    // MOCK IMPLEMENTATION
    // Improved mock: checks if the pin matches any user in the mock DB.
    for (const entry of MOCK_DB.values()) {
        if (entry.pin === pin) {
            return { valid: true };
        }
    }
    return { valid: false };

    /*
    // REAL IMPLEMENTATION
    try {
        const response = await apiClient.post('/api/auth/verify-pin',
            { pin },
            { headers: { Authorization: `Bearer ${idToken}` } }
        );
        return response.data; // { valid: boolean }
    } catch (error) {
        console.error('Error verifying pin:', error);
        return { valid: false };
    }
    */
};


export const getUserProfile = async (idToken: string): Promise<DbUser> => {
    // MOCK IMPLEMENTATION
    // Improved mock: returns the first user found in the DB.
    const userEntry = Array.from(MOCK_DB.values())[0];
    if(userEntry){
        return userEntry.user;
    }
    throw new Error("User not found in mock db");
  /*
  // REAL IMPLEMENTATION
  try {
    const response = await apiClient.get('/api/user/me', {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
  */
};

export const getAIChatResponse = async (idToken: string, message: string): Promise<{ response: string }> => {
    // MOCK IMPLEMENTATION
    await new Promise(res => setTimeout(res, 1000)); // Simulate network delay
    return { response: `This is a mocked AI response to your message: "${message}". In a real application, this would come from the Gemini API.` };

    /*
    // REAL IMPLEMENTATION
    try {
        const response = await apiClient.post('/api/ai/chat',
            { message },
            { headers: { Authorization: `Bearer ${idToken}` } }
        );
        return response.data; // { response: string }
    } catch (error) {
        console.error('Error getting AI response:', error);
        throw error;
    }
    */
};
