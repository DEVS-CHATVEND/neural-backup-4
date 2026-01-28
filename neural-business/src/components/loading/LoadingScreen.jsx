import { useState, useEffect } from 'react';

/**
 * Tela de loading minimalista com spinner
 * @param {{ isLoading: boolean }} props
 */
export const LoadingScreen = ({ isLoading }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      // Aguarda a animação de fade-out antes de remover do DOM
      const timer = setTimeout(() => setIsVisible(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!isVisible) return null;

  return (
    <div className={`loading-screen ${!isLoading ? 'fade-out' : ''}`}>
      <div className="spinner" />
    </div>
  );
};
