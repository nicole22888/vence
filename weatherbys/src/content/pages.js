export const PAGES = {
  documents: {
    title: 'Documents',
    intro: 'Client agreements, tariffs, regulatory notices and service forms.',
    groups: [
      { id: 'terms', h: 'Terms & Conditions', items: [
        ['Client Agreement and Terms & Conditions', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Client-Agreement-and-TCs-CI031-1126_HR.pdf'],
      ]},
      { id: 'guides', h: 'Guides', items: [
        ['Card Management app activation', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Card-Transaction-App-Activation-Guide.pdf'],
      ]},
      { id: 'fees-and-charges', h: 'Fees & charges', items: [
        ['Interest & Charges Tariff', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/A1021_Hampden_Bank_Interest_and_Charges_Tariff_CI018-0326_HR.pdf'],
        ['Fee Information Document - Currency Current Account', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Fee-Information-Currency-Current-Account.pdf'],
        ['Fee Information Document - Personal Current Account (Pounds)', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Fee-Information-Personal-Current-Account.pdf'],
        ['Mortgage Charges Tariff', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Mortgage-Charges-Tariff.pdf'],
      ]},
      { id: 'legal-regulatory', h: 'Legal & Regulatory', items: [
        ['2025 Annual Report and Financial Statements', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden_Bank_Annual_Report_2025.pdf'],
        ['Fair Processing Notice', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Fair-Processing-Notice.pdf'],
        ['FSCS Leaflet', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/fscs_protected-website-leaflet-nov-2025-1.pdf'],
        ['FSCS Info and Acknowledgement', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-FSCS-Basic-Information-no-signature-Dec-25.pdf'],
        ['Privacy Statement', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Privacy-statement.pdf'],
      ]},
      { id: 'services', h: 'Services', items: [
        ['Current Account Switch Service - Switch Agreement', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-CASS-Switch-Agreement.pdf'],
        ['Current Account Switch Service – Switch Guide', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/CASS-Switch-Guide.pdf'],
        ['Standing Order Request', 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/Hampden-Bank-Standing-order-request.pdf'],
      ]},
    ],
  },

  complaints: {
    title: 'Complaints',
    intro: 'If you are dissatisfied with any aspect of your interaction with Hampden Bank, please let us know as soon as possible.',
    blocks: [
      ['How to complain', 'You can complain to us face-to-face, in writing, by telephone or by email. We hope you will feel able to speak to your Private Banker in the first instance and that we will resolve things quickly.'],
      ['What to include', 'Your name and address, as much information on your complaint as you feel you can give, and anything you feel would help resolve the problem.'],
      ['What we will do', 'We will do all we can to resolve your complaint the same day. If we cannot resolve it within 5 working days we will write with an update and let you know when to expect a full response. The FCA allows 8 weeks, though we aim to be much sooner.'],
      ['If you are still not happy', 'Hampden Bank is a member of the Financial Ombudsman Service, which offers a free independent review. You can ask them to review your complaint if our final response does not satisfy you.'],
    ],
    contacts: [
      ['Edinburgh', '0131 226 7300', '20/21 Charlotte Square, Edinburgh EH2 4DF'],
      ['London', '020 3841 9922', '16 St. Martin’s Ledger, Fourth Floor, London EC1A 4EN'],
      ['Email', 'complaintsupport@hampdenbank.com', ''],
      ['Financial Ombudsman Service', '0800 023 4567', 'Exchange Tower, London E14 9SR'],
    ],
  },

  fscs: {
    title: 'FSCS',
    intro: 'Important information about compensation arrangements.',
    blocks: [
      ['Deposit protection', 'Deposits held with Hampden Bank are covered by the Financial Services Compensation Scheme (FSCS), the UK’s deposit guarantee scheme. The FSCS can pay compensation to clients of authorised firms when they fail.'],
      ['The limit', 'Most depositors are entitled to claim up to £120,000. The limit applies to the total of eligible deposits held with Hampden Bank, not to each separate account. For joint accounts each holder has a separate claim.'],
      ['Further information', 'Contact your Private Banker, or the FSCS on 0800 678 1100 or 020 7741 4100. Only compensation-related queries should go to the FSCS.'],
    ],
    link: ['Visit the FSCS site', 'https://www.fscs.org.uk/'],
  },

  'banking-safely': {
    title: 'Fraud and banking safely',
    intro: 'Fraudsters impersonate banks by phone, email and text. Knowing the patterns is most of the defence.',
    blocks: [
      ['We will never ask for', 'Your full password, your complete PIN, or a one-time passcode by phone, email or text.'],
      ['Common approaches', 'A call claiming to be our fraud team asking you to move money to a “safe account”; a text with a link to a login page; an email with an attachment invoice.'],
      ['Before you pay', 'Check the payee name matches, and expect a warning if the account is new. Call us back on a number you looked up yourself, never one given to you in the message.'],
      ['If you have been caught', 'Call the 24-hour card centre on 0345 601 1107, then report it to Action Fraud on 0300 123 2040.'],
    ],
  },

  'support-with-bereavement': {
    title: 'Bereavement support',
    intro: 'We are sorry for your loss. Tell us once and we will handle the rest between our teams.',
    blocks: [
      ['Let us know', 'Message your banker or call the bereavement line on 0131 285 2021. Have the account number and a copy of the death certificate to hand.'],
      ['The account', 'The account is frozen to new payments. Direct debits and standing orders continue until you tell us otherwise.'],
      ['Joint accounts', 'The surviving holder keeps full access and the account moves into their sole name.'],
      ['Sole accounts', 'Funds are released to the executor on production of confirmation. Below the small-estate threshold we can release without probate.'],
    ],
  },

  'contact-us': {
    title: 'Contact',
    intro: 'Existing clients can reach their banker directly. New enquiries are handled by the offices below.',
    contacts: [
      ['Edinburgh', '0131 226 7300', '20/21 Charlotte Square, Edinburgh EH2 4DF'],
      ['London', '020 3841 9922', '16 St. Martin’s Ledger, Fourth Floor, London EC1A 4EN'],
      ['24-hour Cards Centre', '0345 601 1107', 'Lost or stolen cards, compromised details'],
      ['Digital banking', '0345 601 1107', 'App and online banking support'],
    ],
    blocks: [
      ['Office hours', 'Monday to Friday, 9am to 5pm, excluding English bank holidays. Calls may be recorded.'],
    ],
  },

  'cookie-policy': {
    title: 'Cookie policy',
    intro: 'How this site uses cookies, and how to control them.',
    blocks: [
      ['What cookies are', 'Small text files stored by your browser. They let a site remember you between pages.'],
      ['What we use', 'A session cookie to keep you signed in, and a preference cookie to remember your consent choice.'],
      ['Analytics', 'Aggregate page views, so we can see which pages are used. Declining these does not affect sign-in.'],
      ['Controlling them', 'Your browser settings let you block or delete cookies. Blocking the session cookie will sign you out.'],
    ],
  },

  'privacy-notice': {
    title: 'Privacy notice',
    intro: 'What we collect, why, and the rights you have.',
    blocks: [
      ['What we collect', 'Identity, contact and financial details, plus records of how you use digital banking.'],
      ['Why', 'To run your accounts, meet anti-money-laundering duties, and detect fraud.'],
      ['Who we share with', 'Credit reference agencies, payment schemes, regulators, and the FSCS where a claim arises.'],
      ['Your rights', 'Access, correction, erasure where applicable, and complaint to the Information Commissioner’s Office.'],
      ['Retention', 'Account records are kept for six years after the relationship ends, as required.'],
    ],
  },

  'terms-conditions': {
    title: 'Website terms',
    intro: 'The terms on which this site is provided.',
    blocks: [
      ['Use of the site', 'The site is provided for information and to access digital banking. Availability is not guaranteed.'],
      ['Accuracy', 'Rates and figures shown are indicative until confirmed in an instruction.'],
      ['Liability', 'We are not liable for losses from interrupted access except where the law says otherwise.'],
      ['Governing law', 'Scots law governs these terms.'],
    ],
  },

  tpp: {
    title: 'TPP registration',
    intro: 'Information for third-party providers accessing Hampden Bank under the Open Banking regime.',
    blocks: [
      ['Access route', 'Providers should register with the Open Banking Directory and hold FCA authorisation as an AISP or PISP.'],
      ['Sandbox', 'A developer sandbox is available for testing. Production access follows successful certification.'],
      ['Contact', 'openbanking@hampdenbank.com'],
    ],
  },
  'exchange-rate-calculator': {
    title: 'Exchange rate calculator',
    intro: 'Indicative rates for information only. The rate applied is the one quoted when you confirm a payment.',
    blocks: [
      ['How pricing works', 'Rates include our margin. Larger amounts can be priced by the dealing desk on 0131 285 2020.'],
      ['Settlement', 'Foreign currency must be in the account before an outbound payment is sent.'],
      ['Ordering currency', 'Travel cash is available from the Edinburgh office by appointment, two working days ahead.'],
    ],
  },
}

export const INFO_PATHS = Object.keys(PAGES)
