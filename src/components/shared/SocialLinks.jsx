import React from 'react';

const socials = [
  { icon: 'bi-whatsapp', label: 'WhatsApp', value: '(11) 97507-2008', href: 'https://wa.me/5511975072008' },
  { icon: 'bi-linkedin', label: 'LinkedIn', value: '/in/matheusabib', href: 'https://www.linkedin.com/in/matheusabib/' },
  { icon: 'bi-github', label: 'GitHub', value: '/MatheusAbib', href: 'https://github.com/MatheusAbib' }
];

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`}>
      {socials.map(item => (
        <a key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          data-social-tooltip={item.value}
          aria-label={`${item.label}: ${item.value}`}>
          <i className={`bi ${item.icon}`} aria-hidden="true" />
          {item.label}
        </a>
      ))}
    </div>
  );
}