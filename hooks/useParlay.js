import { useContext } from 'react';
import { ParlayContext } from '../context/ParlayContext';

const useParlay = () => {
  const ctx = useContext(ParlayContext);
  if (!ctx) {
    throw new Error('useParlay must be used within a ParlayProvider');
  }
  return ctx;
};

export default useParlay; 