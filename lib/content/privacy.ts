// Privacy Policy page copy — source of truth. Transcribed from Portal_Privacy_Policy.docx.pdf.

export const meta = {
  title: "Privacy Policy & Terms | Portal",
  description:
    "Portal's privacy policy and terms of use governing data protection, site usage, and service compliance.",
};

export const hero = {
  eyebrow: "Legal",
  heading: "Privacy Policy",
  lead: "This Privacy Policy explains how Portal, a workforce solutions provider, collects, uses, and protects personal and business information obtained through our website and services.",
};

export const sections = [
  {
    heading: "1. Introduction",
    body: "This Privacy Policy explains how Portal, a workforce solutions provider, collects, uses, and protects personal and business information obtained through our website and services.",
  },
  {
    heading: "2. Information We Collect",
    body: "We may collect the following types of information:",
    list: [
      "Personal Data: name, email, phone number, company information",
      "Business Data: company size, industry, job roles",
      "Technical Data: IP address, device information, cookies, and usage data",
    ],
  },
  {
    heading: "3. How We Use Your Information",
    body: "Portal uses the collected information to:",
    list: [
      "Provide and manage our services",
      "Respond to inquiries and support requests",
      "Improve our website and offerings",
      "Send updates, newsletters, or relevant communications",
    ],
  },
  {
    heading: "4. Sharing and Disclosure",
    body: "We do not sell your data. We may share information with trusted service providers who support Portal operations, always under confidentiality agreements and for legitimate business purposes.",
  },
  {
    heading: "5. Security of Data",
    body: "We implement administrative, technical, and physical security measures to protect your information against unauthorized access, alteration, disclosure, or destruction.",
  },
  {
    heading: "6. Retention of Data",
    body: "Personal and business information will be retained only as long as necessary to provide services and comply with legal obligations.",
  },
  {
    heading: "7. Your Rights",
    body: "You have the right to access, correct, or request deletion of your personal information. Requests can be made by contacting Portal via the information below.",
  },
  {
    // Must match what Google Tag Manager actually loads (docs/tracking.md).
    // Updated 2026-12-14 for GTM, GA4 and Google Ads conversion tracking.
    heading: "8. Cookies and Analytics",
    body: "We use Google Tag Manager, Google Analytics and Google Ads to understand how visitors use this website and to measure our advertising. These services set cookies and collect information about your visit: the pages you view, how you arrived (for example, from another website or by clicking a Google ad), your device and browser type, your approximate location based on your IP address, and actions such as sending a form, starting a chat, or tapping our phone number or email address. They never receive what you type into our forms or chat.",
    linksIntro: "Google processes this information under its own privacy policy. You can read more or opt out here:",
    links: [
      {
        label: "How Google uses information from sites that use its services",
        href: "https://policies.google.com/technologies/partner-sites",
      },
      {
        label: "Google's Ad Settings (manage ad personalisation)",
        href: "https://adssettings.google.com",
      },
      {
        label: "Google Analytics opt-out browser add-on",
        href: "https://tools.google.com/dlpage/gaoptout",
      },
    ],
    note: "You can also block or delete cookies in your browser settings; the site still works without them.",
  },
  {
    heading: "9. Changes to Privacy Policy",
    body: "Portal may update this Privacy Policy periodically. Changes will be posted on the website, and the updated policy will take effect immediately upon posting.",
  },
];

export const contactInfo = {
  heading: "10. Contact Information",
  intro: "For questions or concerns regarding this Privacy Policy, please contact us at:",
  email: {
    label: "Email",
    display: "portal@helprofgrp.com",
    href: "mailto:portal@helprofgrp.com",
  },
  phone: {
    label: "Phone",
    display: "+63976 653 7269",
    href: "tel:+639766537269",
  },
  address: {
    label: "Address",
    display: "Offices across Luzon, Visayas, and Mindanao, Philippines",
  },
};
