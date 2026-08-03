'use client';

import { useState } from 'react';

export default function ExpandableText({ text, maxChars = 160, className = "", style = {} }) {
  const [expanded, setExpanded] = useState(false);

  if (!text || text.length <= maxChars) {
    return <p className={className} style={style}>{text}</p>;
  }

  const truncatedText = text.slice(0, maxChars).trim() + '...';

  return (
    <div className="expandable-text-wrapper">
      {/* Mobile View with Read More Toggle */}
      <div className="d-block d-md-none">
        <p className={className} style={style}>
          {expanded ? text : truncatedText}
        </p>
        <button
          type="button"
          className="btn-read-more-mobile"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show Less ↑' : 'Read More ↓'}
        </button>
      </div>

      {/* Desktop View always full */}
      <div className="d-none d-md-block">
        <p className={className} style={style}>{text}</p>
      </div>
    </div>
  );
}
