export const ROUTE_PATHS = {
  HOME: '/',
  FORECLOSURE_RESOURCES: '/foreclosure-resources',
  FAQ: '/faq',
  REVIEWS: '/reviews',
} as const;

export const CONTACT_INFO = {
  PHONE: '720.663.7346',
  PHONE_DISPLAY: '(720) 663-7346',
  EMAIL: 'skyler@gmash.co',
  COMPANY_NAME: 'Stop My Foreclosure',
  TAGLINE: 'Foreclosure Prevention Resources & Support',
  EXTERNAL_LINKS: {
    DEBT_HELP: 'https://gmash.co/foreclosuresupport',
    REVIEWS: 'https://gmash.com/Reviews',
  },
} as const;

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  message: string;
}

export const validateForm = (data: ContactFormData): { isValid: boolean; errors: Partial<Record<keyof ContactFormData, string>> } => {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[\d\s()+-]+$/.test(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.propertyAddress.trim()) {
    errors.propertyAddress = 'Property address is required';
  }

  if (!data.message.trim()) {
    errors.message = 'Message is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  return phone;
};

export const FORECLOSURE_RESOURCES = [
  {
    title: 'U.S. Government – Avoid Foreclosure',
    description: 'Overview of federal help, links to HUD housing counseling, and state Homeowner Assistance Fund programs.',
    url: 'https://www.usa.gov/avoid-foreclosure',
    category: 'Federal Resources',
  },
  {
    title: 'HUD – Avoiding Foreclosure',
    description: 'Official federal page on options like forbearance, loan modification, and how to find a free HUD-approved housing counselor.',
    url: 'https://www.hud.gov/helping-americans/avoiding-foreclosure',
    category: 'Federal Resources',
  },
  {
    title: 'HUD – Foreclosure Prevention Counseling',
    description: 'Details on what HUD-certified counselors do and links to additional homeowner resources.',
    url: 'https://www.hudexchange.info/programs/housing-counseling/foreclosure-prevention/',
    category: 'Federal Resources',
  },
  {
    title: 'Consumer Financial Protection Bureau',
    description: 'Federal guidance on working with your servicer, finding a counselor or lawyer, and avoiding scams.',
    url: 'https://www.consumerfinance.gov/about-us/blog/we-have-resources-help-avoid-foreclosure/',
    category: 'Federal Resources',
  },
  {
    title: 'Nolo – Ten Steps to Prevent Foreclosure',
    description: 'Practical step-by-step guide (documents to gather, rights, budgeting, mediation, and negotiation tips).',
    url: 'https://www.nolo.com/legal-encyclopedia/ten-steps-you-can-take-prevent-foreclosure.html',
    category: 'Educational Guides',
  },
  {
    title: 'LawInfo – 10 Tips for Avoiding Foreclosure',
    description: 'Plain-language tips on contacting your lender, loan modifications, and other options.',
    url: 'https://www.lawinfo.com/resources/foreclosure/ten-tips-for-avoiding-foreclosure.html',
    category: 'Educational Guides',
  },
  {
    title: 'Colorado Housing and Finance Authority (CHFA)',
    description: 'Connects Colorado homeowners with free HUD-approved foreclosure prevention counseling and the Colorado Foreclosure Hotline.',
    url: 'https://www.chfainfo.com/homeownership/foreclosure-prevention',
    category: 'Colorado Resources',
  },
  {
    title: 'Colorado Housing Connects',
    description: 'Central hotline that routes you to local, HUD-approved housing counselors.',
    url: 'https://coloradohousingconnects.org/homeowners-i-need-help-avoiding-foreclosure/',
    category: 'Colorado Resources',
  },
  {
    title: 'City and County of Denver – Foreclosure Prevention',
    description: 'Denver-specific booklet listing local HUD-approved counseling agencies and step-by-step guidance.',
    url: 'https://denvergov.org/files/assets/public/v/1/housing-stability/documents/a.-foreclosure-booklet-english.pdf',
    category: 'Colorado Resources',
  },
  {
    title: 'City of Aurora – Foreclosure Prevention Counseling',
    description: 'Free counseling that also serves Denver metro residents, including negotiation help with lenders and program referrals.',
    url: 'https://www.auroragov.org/residents/community_development/foreclosure_assistance',
    category: 'Colorado Resources',
  },
  {
    title: 'Colorado Department of Housing',
    description: 'Information on foreclosures, evictions, and legal help available in Colorado.',
    url: 'https://doh.colorado.gov/foreclosures-evictions-and-legal-help',
    category: 'Colorado Resources',
  },
  {
    title: 'Colorado Division of Real Estate',
    description: 'Understanding the Colorado Foreclosure Protection Act and your rights.',
    url: 'https://dre.colorado.gov/division-notifications/understanding-the-colorado-foreclosure-protection-act-0',
    category: 'Colorado Resources',
  },
] as const;

export const FAQ_DATA = [
  {
    question: 'What is foreclosure?',
    answer: 'Foreclosure is a legal process where a lender attempts to recover the balance of a loan from a borrower who has stopped making payments. The lender can force the sale of the asset (typically a home) used as collateral for the loan.',
    source: 'https://www.consumerfinance.gov/ask-cfpb/what-is-foreclosure-en-289/',
  },
  {
    question: 'How long does the foreclosure process take in Colorado?',
    answer: 'In Colorado, foreclosure is typically a non-judicial process that can take 4-6 months from the first missed payment to the foreclosure sale. However, timelines can vary based on individual circumstances and lender procedures.',
    source: 'https://dre.colorado.gov/division-notifications/understanding-the-colorado-foreclosure-protection-act-0',
  },
  {
    question: 'What are my options if I\'m facing foreclosure?',
    answer: 'Options include loan modification, forbearance, repayment plans, short sale, deed in lieu of foreclosure, or bankruptcy. A HUD-approved housing counselor can help you understand which option is best for your situation.',
    source: 'https://www.hud.gov/helping-americans/avoiding-foreclosure',
  },
  {
    question: 'Is foreclosure counseling really free?',
    answer: 'Yes. HUD-approved housing counseling agencies provide free foreclosure prevention counseling. These services are funded by HUD and are available to all homeowners at no cost.',
    source: 'https://www.hudexchange.info/programs/housing-counseling/foreclosure-prevention/',
  },
  {
    question: 'Will foreclosure ruin my credit forever?',
    answer: 'A foreclosure can significantly impact your credit score and remain on your credit report for up to 7 years. However, with responsible financial management, you can rebuild your credit over time.',
    source: 'https://www.consumerfinance.gov/ask-cfpb/how-long-does-negative-information-remain-on-my-credit-report-en-1317/',
  },
  {
    question: 'Can I sell my house if I\'m in foreclosure?',
    answer: 'Yes, you can sell your home even after receiving a foreclosure notice, as long as the sale is completed before the foreclosure sale date. This is often called a "short sale" if you owe more than the home is worth.',
    source: 'https://www.nolo.com/legal-encyclopedia/ten-steps-you-can-take-prevent-foreclosure.html',
  },
  {
    question: 'What is a loan modification?',
    answer: 'A loan modification is a permanent change to one or more terms of your mortgage loan, such as the interest rate, monthly payment amount, or loan term. This can make your payments more affordable.',
    source: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-mortgage-loan-modification-en-273/',
  },
  {
    question: 'What is forbearance?',
    answer: 'Forbearance is a temporary postponement or reduction of your mortgage payments. It provides short-term relief while you work to resolve your financial difficulties.',
    source: 'https://www.consumerfinance.gov/ask-cfpb/what-is-forbearance-en-289/',
  },
  {
    question: 'How do I contact a HUD-approved housing counselor?',
    answer: 'You can call the Colorado Foreclosure Hotline at 1.877.601.HOPE (4673) or visit the HUD website to find a counselor near you. All counseling is free and confidential.',
    source: 'https://www.chfainfo.com/homeownership/foreclosure-prevention',
  },
  {
    question: 'What documents do I need to apply for foreclosure assistance?',
    answer: 'Typically, you\'ll need recent pay stubs, tax returns, bank statements, mortgage statements, and a hardship letter explaining your situation. A housing counselor can provide a complete list.',
    source: 'https://www.nolo.com/legal-encyclopedia/ten-steps-you-can-take-prevent-foreclosure.html',
  },
  {
    question: 'Can bankruptcy stop foreclosure?',
    answer: 'Filing for bankruptcy can temporarily halt foreclosure through an automatic stay. Chapter 13 bankruptcy may allow you to catch up on missed payments over time. Consult with a bankruptcy attorney to understand your options.',
    source: 'https://www.nolo.com/legal-encyclopedia/bankruptcy-foreclosure-faq.html',
  },
  {
    question: 'What is a short sale?',
    answer: 'A short sale occurs when you sell your home for less than what you owe on the mortgage, with the lender\'s approval. This can help you avoid foreclosure, though it will still impact your credit.',
    source: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-short-sale-en-291/',
  },
  {
    question: 'What are my rights during foreclosure in Colorado?',
    answer: 'Colorado law provides certain protections, including the right to receive proper notice, the right to cure the default, and protections against foreclosure rescue scams. The Colorado Foreclosure Protection Act outlines these rights.',
    source: 'https://dre.colorado.gov/division-notifications/understanding-the-colorado-foreclosure-protection-act-0',
  },
  {
    question: 'How can I avoid foreclosure scams?',
    answer: 'Be wary of anyone who asks for upfront fees, pressures you to sign over your deed, or promises to stop foreclosure immediately. Always work with HUD-approved counselors and verify credentials before sharing personal information.',
    source: 'https://www.consumerfinance.gov/about-us/blog/we-have-resources-help-avoid-foreclosure/',
  },
  {
    question: 'What happens if I just walk away from my home?',
    answer: 'Walking away (strategic default) can lead to foreclosure, damage your credit, and potentially result in a deficiency judgment where you still owe money after the home is sold. It\'s better to explore all options with a counselor first.',
    source: 'https://www.nolo.com/legal-encyclopedia/ten-steps-you-can-take-prevent-foreclosure.html',
  },
  {
    question: 'Can I get my home back after foreclosure?',
    answer: 'In some states, you may have a "right of redemption" to buy back your home after foreclosure. Colorado law provides limited redemption rights. Contact a housing counselor or attorney to understand your specific situation.',
    source: 'https://dre.colorado.gov/division-notifications/understanding-the-colorado-foreclosure-protection-act-0',
  },
  {
    question: 'Will I owe money after foreclosure?',
    answer: 'If your home sells for less than what you owe (including fees and costs), you may face a deficiency judgment. Colorado law has specific rules about deficiency judgments, so consult with an attorney.',
    source: 'https://www.nolo.com/legal-encyclopedia/deficiency-judgments-after-foreclosure-colorado.html',
  },
  {
    question: 'How soon should I seek help if I\'m struggling with payments?',
    answer: 'Contact a housing counselor as soon as you anticipate difficulty making payments. Early intervention provides more options and better outcomes. Don\'t wait until you\'re already behind.',
    source: 'https://www.hud.gov/helping-americans/avoiding-foreclosure',
  },
  {
    question: 'What is a deed in lieu of foreclosure?',
    answer: 'A deed in lieu of foreclosure is when you voluntarily transfer ownership of your property to the lender to satisfy the loan and avoid foreclosure. This option requires lender approval and may have tax implications.',
    source: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-deed-in-lieu-of-foreclosure-en-1475/',
  },
  {
    question: 'Are there government programs to help with foreclosure?',
    answer: 'Yes, programs like the Homeowner Assistance Fund and various state-specific programs provide financial assistance to eligible homeowners. A HUD-approved counselor can help you determine which programs you qualify for.',
    source: 'https://www.usa.gov/avoid-foreclosure',
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    location: 'Denver, CO',
    quote: 'The team helped me understand my options and connected me with a HUD counselor. I was able to modify my loan and keep my home. Forever grateful!',
    rating: 5,
  },
  {
    name: 'Michael R.',
    location: 'Aurora, CO',
    quote: 'Professional, compassionate, and knowledgeable. They guided me through every step and helped me avoid foreclosure. Highly recommend their services.',
    rating: 5,
  },
  {
    name: 'Jennifer L.',
    location: 'Colorado Springs, CO',
    quote: 'I was overwhelmed and didn\'t know where to turn. The free consultation gave me hope and a clear path forward. Thank you for saving my home!',
    rating: 5,
  },
] as const;
