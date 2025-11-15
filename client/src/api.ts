const API_BASE_URL = 'http://localhost:4000/api';

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'An error occurred');
  }
  return response.json();
};

export const login = (username: string, password: string) => {
  return fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  }).then(handleResponse);
};

export const register = (username: string, password: string) => {
  return fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  }).then(handleResponse);
};

export const fetchTree = () => {
  return fetch(`${API_BASE_URL}/nodes`).then(handleResponse);
};

export const postRootNode = (value: number, token: string) => {
  return fetch(`${API_BASE_URL}/nodes/root`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ value }),
  }).then(handleResponse);
};

export const postReply = (
  parentId: string,
  operator: string,
  operand: number,
  token: string
) => {
  return fetch(`${API_BASE_URL}/nodes/reply/${parentId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ operator, operand }),
  }).then(handleResponse);
};