import { useEffect, useRef } from 'react';

/**
 * `current` is true while the component is on screen. Card readers and sensors answer
 * asynchronously; check it after an await so a late answer never reaches the next patient.
 */
export function useMountedRef() {
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return mounted;
}
