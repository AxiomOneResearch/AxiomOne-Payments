'use client';

import { useEffect } from 'react';

/**
 * Normalizes the browser navigation state on /pay before mounting the payment form.
 */
export function CheckoutHandoff() {
  useEffect(() => {
    window.location.replace(window.location.href);
  }, []);

  return (
    <noscript>
      <meta httpEquiv="refresh" content="0" />
    </noscript>
  );
}
