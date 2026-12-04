import React from 'react';
import { Link } from 'react-router-dom';

interface EndpointLinkProps {
  to: string;
  className?: string;
  children: React.ReactNode;
}

export const EndpointLink: React.FC<EndpointLinkProps> = ({ to, className, children }) => {
  if (/^https?:\/\//i.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
};
