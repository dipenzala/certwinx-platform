import React from 'react';
import LegalShell from './LegalShell';
import { SITE } from '../../lib/constants';

export default function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy">
      <p>{SITE.legalName} respects your privacy and collects personal information only when voluntarily submitted through inquiry forms, calculators, client portals, or AI assistant interactions with consent.</p>
      <h2>Information We Collect</h2>
      <p>Name, business name, email address, phone/WhatsApp number, project requirements, and uploaded project documents for active client engagements.</p>
      <h2>How We Use Information</h2>
      <p>To prepare quotations, deliver software/IT/marketing services, respond to support tickets, and maintain contractual billing records.</p>
      <h2>Contact</h2>
      <p>Privacy questions can be sent to {SITE.email} or {SITE.address}.</p>
    </LegalShell>
  );
}
