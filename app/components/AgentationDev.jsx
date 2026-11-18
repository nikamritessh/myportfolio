'use client';

import { Agentation } from 'agentation';

export default function AgentationDev() {
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="agentation-root">
      <Agentation />
    </div>
  );
}
