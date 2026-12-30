import React from 'react';
import LegalShell from './LegalShell';
import { SITE } from '../../lib/constants';

export default function RefundPolicy() {
  return (
    <LegalShell title="Refund & Cancellation Policy">
      <p>Refund eligibility for IT, software, design, AI, and marketing engagements with {SITE.legalName} depends on milestone completion status defined in your approved quotation or contract.</p>
      <h2>Third-Party Charges</h2>
      <p>Domain registrations, hosting renewals, paid plugins/licenses, ad spend paid to platforms, and API usage charges are non-refundable once incurred.</p>
      <h2>Requests</h2>
      <p>Submit cancellation or billing inquiries to {SITE.email} with your quotation or invoice number.</p>
    </LegalShell>
  );
}
