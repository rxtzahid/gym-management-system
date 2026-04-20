import { useContext } from 'react';
import GymContext from '../context/GymContext';

const useGym = () => {
  const context = useContext(GymContext);
  if (!context) {
    throw new Error('useGym must be used within GymProvider');
  }
  return context;
};

export default useGym;
