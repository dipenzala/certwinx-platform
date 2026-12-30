import React from 'react';
import LegalShell from './LegalShell';
import { SITE } from '../../lib/constants';

export default function Terms() {
  return (
    <LegalShell title="Terms & Conditions">
      <p>By using {SITE.domain}, you agree to these terms governing proposals, digital delivery, intellectual property, and payment obligations with {SITE.legalName}.</p>
      <h2>Pricing & Scope</h2>
      <p>Prices shown on the website are editable starting proposals in INR. Final commercial scope, deliverables, GST, and payment milestones are confirmed in writing via signed quotation or agreement.</p>
      <h2>Third-Party Costs</h2>
      <p>Cloud hosting, domains, external AI API usage, paid software licenses, WhatsApp conversation fees, app store developer fees, and advertising budgets are billed separately unless expressly included in writing.</p>
      <h2>No Guaranteed Outcomes</h2>
      <p>Digital marketing, SEO, and AI services do not guarantee specific search rankings, lead volumes, conversion rates, or revenue figures.</p>
    </LegalShell>
  );
}
