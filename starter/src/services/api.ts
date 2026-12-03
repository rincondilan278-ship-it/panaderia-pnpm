import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://6b10cc8b1d9340df4e95fce3.mockapi.io/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});