'use client';

import { useState } from 'react';

export default function ExpandableBlock({ children, previewLines = 6, className = "", style = {} }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`expandable-block-wrapper ${className}`} style={style}>
      {/* Mobile View with CSS line clamp & single toggle */}
      <div className="d-block d-md-none">
        <div 
          style={{
            display: expanded ? 'block' : '-webkit-box',
            WebkitLineClamp: expanded ? 'none' : previewLines,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {children}
        </div>
        <button
          type="button"
          className="btn-read-more-mobile mt-3"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show Less ↑' : 'Read More ↓'}
        </button>
      </div>

      {/* Desktop View always full */}
      <div className="d-none d-md-block">
        {children}
      </div>
    </div>
  );
}
