import { useEffect, useState } from 'react';
import { SITE } from '../lib/site';

// Renders a mailto link only in the browser, so the address never appears in
// the server-rendered HTML that simple scrapers read.
export default function EmailLink({ children, className, 'aria-label': ariaLabel }) {
  const [email, setEmail] = useState('');

  useEffect(() => {
    setEmail(SITE.email);
  }, []);

  if (!email) {
    return <span className={className}>{children}</span>;
  }

  return (
    <a href={`mailto:${email}`} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
