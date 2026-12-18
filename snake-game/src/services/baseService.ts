import axios from 'axios';

export const get = async (url: string) => {
  return axios.get(url);
}

export const post = async <T>(url: string, body: T) => {
  return axios.post(url, body);
}

export const remove = async <T>(url: string) => {
  return axios.delete(url);
} 