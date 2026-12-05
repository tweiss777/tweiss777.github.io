import { DimensionContext } from '../Contexts/DimensionProvider';
import { useContext } from 'react';

type Dimension = {
  width: number;
  height: number;
};

export const useDimensions = (): Dimension => useContext(DimensionContext);
