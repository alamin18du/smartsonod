import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const authAPI = {
  register: (userData) => axios.post(`${API_BASE_URL}/auth/register`, userData),
  login: (email, password) => axios.post(`${API_BASE_URL}/auth/login`, { email, password })
};

const certificateAPI = {
  apply: (token, certificateData) => 
    axios.post(`${API_BASE_URL}/certificates/apply`, certificateData, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  getMyCertificates: (token) =>
    axios.get(`${API_BASE_URL}/certificates/my-certificates`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  getCertificate: (token, id) =>
    axios.get(`${API_BASE_URL}/certificates/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
};

const paymentAPI = {
  createPaymentIntent: (token, certificateId) =>
    axios.post(`${API_BASE_URL}/payments/create-payment-intent`, { certificateId }, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  confirmPayment: (token, paymentData) =>
    axios.post(`${API_BASE_URL}/payments/confirm-payment`, paymentData, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
};

const adminAPI = {
  getAllCertificates: (token) =>
    axios.get(`${API_BASE_URL}/admin/certificates`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  approveCertificate: (token, id, notes) =>
    axios.put(`${API_BASE_URL}/admin/certificate/${id}/approve`, { notes }, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  rejectCertificate: (token, id, notes) =>
    axios.put(`${API_BASE_URL}/admin/certificate/${id}/reject`, { notes }, {
      headers: { 'Authorization': `Bearer ${token}` }
    }),
  getStats: (token) =>
    axios.get(`${API_BASE_URL}/admin/stats`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
};

export { authAPI, certificateAPI, paymentAPI, adminAPI };
