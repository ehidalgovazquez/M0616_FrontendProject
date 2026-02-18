import api from './api';

export const getClientById = async (id) => {
  try {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateClient = async (id, clientData) => {
  try {
    const response = await api.put(`/clients/${id}`, clientData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteClient = async (id) => {
  try {
    return await api.delete(`/clients/${id}`);
  } catch (error) {
    throw error;
  }
};