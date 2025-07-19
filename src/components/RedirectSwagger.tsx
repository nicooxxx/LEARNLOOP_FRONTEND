import { useEffect } from 'react';

export default function RedirectToSwagger() {
  useEffect(() => {
    window.location.href = 'https://project-learn-loop-backend.onrender.com/api-docs';
  }, []);

  return null; // oder ein Ladeindikator
}