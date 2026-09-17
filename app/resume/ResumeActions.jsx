'use client';

import { useEffect } from 'react';
import { Printer } from 'lucide-react';
import DownloadResumeButton from './DownloadResumeButton';

export default function ResumeActions() {
  useEffect(() => {
    const onBefore = () => document.body.classList.add('is-printing');
    const onAfter = () => document.body.classList.remove('is-printing');
    window.addEventListener('beforeprint', onBefore);
    window.addEventListener('afterprint', onAfter);
    return () => {
      window.removeEventListener('beforeprint', onBefore);
      window.removeEventListener('afterprint', onAfter);
      onAfter();
    };
  }, []);

  return (
    <div className="resume-actions no-print">
      <DownloadResumeButton />
      <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
        <Printer size={16} />
        Print
      </button>
    </div>
  );
}
