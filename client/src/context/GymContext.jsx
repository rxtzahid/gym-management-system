import React, { createContext, useState, useCallback } from 'react';
import gymService from '../services/gymService';

const GymContext = createContext();

export const GymProvider = ({ children }) => {
  const [gyms, setGyms] = useState([]);
  const [currentGym, setCurrentGym] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchGyms = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const response = await gymService.getAllGyms(params);
      setGyms(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchGymById = useCallback(async (id) => {
    setLoading(true);
    try {
      const response = await gymService.getGymById(id);
      setCurrentGym(response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchGyms = useCallback(async (query) => {
    setLoading(true);
    try {
      const response = await gymService.searchGyms(query);
      setGyms(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    gyms,
    currentGym,
    loading,
    error,
    fetchGyms,
    fetchGymById,
    searchGyms,
    setCurrentGym,
  };

  return (
    <GymContext.Provider value={value}>
      {children}
    </GymContext.Provider>
  );
};

export default GymContext;
