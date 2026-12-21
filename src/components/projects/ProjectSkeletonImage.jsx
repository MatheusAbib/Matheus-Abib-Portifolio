import React, { useState } from 'react';

function ImageContent({ className = '', src, onError, ...props }) {
  const [status, setStatus] = useState('loading');
  return <img {...props} src={src} className={`${className} project-skeleton-image is-${status}`} onLoad={() => setStatus('loaded')} onError={event => { setStatus('failed'); onError?.(event); }} />;
}

export default function ProjectSkeletonImage(props) {
  return <ImageContent key={props.src} {...props} />;
}
