import { fetchApi } from './api';

export const login = async (email, password, role) => {
  const data = await fetchApi('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role }),
  });
  
  if (data && data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('userRole', data.role.toLowerCase());
    localStorage.setItem('userId', data.userId);
    localStorage.setItem('userName', data.fullName);
    localStorage.setItem('userEmail', data.email);
  }
  return data;
};

// Accepts either (fullName, email, password, role) or a single object { fullName, email, password, role }
export const register = async (fullNameOrObj, email, password, role) => {
  let payload;
  if (typeof fullNameOrObj === 'object' && fullNameOrObj !== null) {
    payload = fullNameOrObj;
  } else {
    payload = { fullName: fullNameOrObj, email, password, role };
  }

  const data = await fetchApi('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  
  // Only update localStorage if there's no existing session (i.e., user is registering themselves)
  // If an admin is logged in and creates a new user, we don't overwrite the admin's token
  const existingToken = localStorage.getItem('token');
  if (data && data.token && !existingToken) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('userRole', data.role.toLowerCase());
    localStorage.setItem('userId', data.userId);
    localStorage.setItem('userName', data.fullName);
    localStorage.setItem('userEmail', data.email);
  }
  return data;
};


export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userId');
  localStorage.removeItem('userName');
  localStorage.removeItem('userEmail');
};
