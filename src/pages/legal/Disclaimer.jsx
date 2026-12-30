import React from 'react';
import LegalShell from './LegalShell';
import { SITE } from '../../lib/constants';

export default function Disclaimer() {
  return (
    <LegalShell title="Disclaimer">
      <p>Showcase items explicitly marked "Concept Demonstration" illustrate engineering capabilities and do not represent live client achievements or testimonials.</p>
      <p>AI responses from WinX AI are informational and grounded in approved business summaries; final commercial commitments are confirmed solely in written quotations issued by {SITE.legalName}.</p>
    </LegalShell>
  );
}
