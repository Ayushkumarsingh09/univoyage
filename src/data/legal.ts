export const legalPages: Record<string, { title: string; description: string; sections: { heading: string; paragraphs: string[] }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How UniVoyage collects, uses, and protects your personal information.',
    sections: [
      { heading: 'Information We Collect', paragraphs: ['We collect information you provide directly, such as newsletter email addresses and contact form submissions. We also collect anonymous usage data through analytics tools.'] },
      { heading: 'How We Use Information', paragraphs: ['We use your information to respond to inquiries, send newsletter updates with your consent, improve our content, and analyze site traffic.'] },
      { heading: 'Cookies', paragraphs: ['We use cookies for analytics and site functionality. See our Cookie Policy for details.'] },
      { heading: 'Your Rights', paragraphs: ['You may request access to, correction of, or deletion of your personal data by contacting hello@univoyage.com.'] },
    ],
  },
  terms: {
    title: 'Terms of Service',
    description: 'Terms and conditions for using the UniVoyage platform.',
    sections: [
      { heading: 'Acceptance of Terms', paragraphs: ['By accessing UniVoyage, you agree to these Terms of Service.'] },
      { heading: 'Use of Content', paragraphs: ['All content is provided for informational and educational purposes. You may not reproduce or commercially exploit our content without written permission.'] },
      { heading: 'No Professional Advice', paragraphs: ['UniVoyage does not provide legal, immigration, or financial advice. Always consult qualified professionals.'] },
      { heading: 'Limitation of Liability', paragraphs: ['UniVoyage is not liable for decisions made based on our content.'] },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    description: 'How UniVoyage uses cookies and similar technologies.',
    sections: [
      { heading: 'What Are Cookies', paragraphs: ['Cookies are small text files stored on your device when you visit our website.'] },
      { heading: 'Cookies We Use', paragraphs: ['Essential cookies for site functionality, analytics cookies via Google Analytics, and preference cookies for tools like the deadline tracker.'] },
      { heading: 'Managing Cookies', paragraphs: ['You can control cookies through your browser settings. Disabling cookies may affect site functionality.'] },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    description: 'Important disclaimers about UniVoyage content and services.',
    sections: [
      { heading: 'General Disclaimer', paragraphs: ['Information on UniVoyage is for general educational purposes only. We make no warranties about completeness or reliability.'] },
      { heading: 'Not Professional Advice', paragraphs: ['Content does not constitute legal, immigration, financial, or academic advice.'] },
      { heading: 'External Links', paragraphs: ['We link to external websites for reference and are not responsible for their content.'] },
    ],
  },
  'editorial-policy': {
    title: 'Editorial Policy',
    description: 'Our standards for creating accurate, trustworthy educational content.',
    sections: [
      { heading: 'Our Commitment', paragraphs: ['UniVoyage provides accurate, helpful, and unbiased educational content for international students.'] },
      { heading: 'Content Standards', paragraphs: ['Articles are researched using official sources, reviewed by experts, cited with references, and updated regularly.'] },
      { heading: 'Independence', paragraphs: ['UniVoyage maintains editorial independence. Content is not influenced by advertisers.'] },
    ],
  },
  'corrections-policy': {
    title: 'Corrections Policy',
    description: 'How UniVoyage handles content corrections and updates.',
    sections: [
      { heading: 'Reporting Errors', paragraphs: ['Contact hello@univoyage.com with the article URL, specific error, and supporting source if available.'] },
      { heading: 'Our Process', paragraphs: ['We review requests within 5 business days, correct verified errors promptly, and note significant revisions with dates.'] },
    ],
  },
  'scholarship-disclaimer': {
    title: 'Scholarship Disclaimer',
    description: 'Important information about scholarship content on UniVoyage.',
    sections: [
      { heading: 'Scholarship Information', paragraphs: ['Scholarship details change frequently. Information is for educational purposes only.'] },
      { heading: 'Verify Before Applying', paragraphs: ['Always verify details directly with the awarding organization before applying.'] },
    ],
  },
  'visa-disclaimer': {
    title: 'Visa Disclaimer',
    description: 'Important disclaimer about student visa information on UniVoyage.',
    sections: [
      { heading: 'Not Immigration Advice', paragraphs: ['Visa information is for general educational purposes only and does not constitute legal advice.'] },
      { heading: 'Verify With Official Sources', paragraphs: ['Always verify requirements with official embassy websites and government immigration portals.'] },
    ],
  },
};
