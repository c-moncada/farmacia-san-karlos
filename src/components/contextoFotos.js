import { createContext, useContext } from 'react';

/* Puente entre cada <Foto> y el lightbox: la foto avisa cuando su archivo
   existe de verdad, y pide abrir el visor cuando la tocan. Va en su propio
   archivo para que Foto y ProveedorFotos no se importen en círculo. */
export const ContextoFotos = createContext(null);

export function useFotos() {
  return useContext(ContextoFotos);
}
