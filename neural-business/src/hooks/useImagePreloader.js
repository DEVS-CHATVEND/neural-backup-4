import { useState, useEffect } from 'react';

/**
 * Hook para fazer preload de imagens com suporte a carregamento prioritário
 * @param {string[]} imageSources - Array de URLs/paths das imagens
 * @param {number[]} priorityIndices - Índices das imagens prioritárias (carregam primeiro)
 * @returns {{ isLoaded: boolean, allLoaded: boolean, progress: number, loadedCount: number, totalCount: number }}
 */
export function useImagePreloader(imageSources, priorityIndices = []) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);

  const totalCount = imageSources.length;
  const progress = totalCount > 0 ? Math.round((loadedCount / totalCount) * 100) : 0;

  useEffect(() => {
    if (imageSources.length === 0) {
      setIsLoaded(true);
      setAllLoaded(true);
      return;
    }

    let isMounted = true;
    let loaded = 0;

    const loadImage = (src) => {
      return new Promise((resolve) => {
        const img = new Image();

        img.onload = () => {
          if (isMounted) {
            loaded++;
            setLoadedCount(loaded);
          }
          resolve();
        };

        img.onerror = () => {
          // Continua mesmo se uma imagem falhar
          if (isMounted) {
            loaded++;
            setLoadedCount(loaded);
          }
          resolve();
        };

        img.src = src;
      });
    };

    // Separa imagens prioritárias das demais
    const hasPriority = priorityIndices.length > 0;
    const priorityImages = hasPriority
      ? priorityIndices.map(i => imageSources[i]).filter(Boolean)
      : imageSources;
    const backgroundImages = hasPriority
      ? imageSources.filter((_, i) => !priorityIndices.includes(i))
      : [];

    // Carrega imagens prioritárias primeiro
    Promise.all(priorityImages.map(loadImage)).then(() => {
      if (isMounted) {
        setIsLoaded(true);
      }

      // Depois carrega o resto em background
      if (backgroundImages.length > 0) {
        Promise.all(backgroundImages.map(loadImage)).then(() => {
          if (isMounted) {
            setAllLoaded(true);
          }
        });
      } else {
        if (isMounted) {
          setAllLoaded(true);
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, [imageSources, priorityIndices]);

  return { isLoaded, allLoaded, progress, loadedCount, totalCount };
}
