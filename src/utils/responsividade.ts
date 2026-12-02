import { useMemo } from 'react';
import { PixelRatio, useWindowDimensions } from 'react-native';

const BASE_WIDTH = 402;

const MAX_WIDTH = 480;

export type Scale = (size: number) => number;

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const factor = Math.min(width, MAX_WIDTH) / BASE_WIDTH;
    const s: Scale = (size) => PixelRatio.roundToNearestPixel(size * factor);
    return { width, height, s };
  }, [width, height]);
}