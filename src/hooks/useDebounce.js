import { useEffect, useState } from 'react';

/**
 * Menunda perubahan nilai selama `delay` ms.
 * Dipakai pada fitur pencarian supaya request API tidak dipanggil
 * setiap ketikan huruf (mencegah aplikasi lemot/macet).
 */
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
