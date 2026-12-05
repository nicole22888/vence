export const CREST = '/crest.svg'
export const BANNER_IMAGE = 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/content/New-digital-banking-banner.jpg?fit=squeeze&format=baseline-jpeg&quality=80&width=2040'
export const FSCS_BADGE = 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/images/FSCS_Protected-Badge-RGB_Landscape_PURPLE-Pos_2025-12-17-121320_tdyh.png?fit=cover&quality=82&width=1200'

const ICO = (n) => `https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/images/${n}.svg`

export const STORE_BADGES = [
  { src: 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/images/apple-app-store.svg', alt: 'Download on the App Store', href: 'https://apps.apple.com/gb/app/hampden-co/id1394519013' },
  { src: 'https://cdn.craft.cloud/019db931-b985-7148-ac09-8f1d1e20d1a6/assets/content/hampden/images/google-play-badge.svg', alt: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=com.hampdenandco.mobile&pli=1' },
]

export const NAV = [
  { label: 'Banking', href: '/banking', active: true, items: ['Day-to-day banking', 'Digital banking', 'Banking for Trusts', 'Support', 'Apple Pay', 'Google Pay'] },
  { label: 'Deposits', href: '/deposits' },
  { label: 'Borrowing', href: '/borrowing', items: ['Residential mortgages', 'Family (Guarantor) mortgages', 'Retirement mortgages', 'Self-build mortgages', 'Portfolio lending', 'Multi-property mortgages', 'Holiday and Buy-to-let mortgages', 'Overdrafts'] },
  { label: 'Other Services', href: '/other-services', items: ['Credit Unions', 'Xero account integration'] },
  { label: 'About Us', href: '/about-us', items: ['Meet the team', 'What our clients say', 'Working with us', 'Shareholder information', 'Sustainability'] },
  { label: 'Latest', href: '/latest', items: ['Insights', 'News', 'Press Enquiries'] },
  { label: 'Advisers', href: '/advisers' },
]

export const ALERT = 'Fraudsters are targeting clients by impersonating banks. Never share your login details or one-time passwords, and never enter information into a website unless you are certain it is genuine. If in doubt, please contact your banker.'

const FAQ_BANKING = [
  { q: 'What do I need to login to my account?', a: 'To login, you will need to enter the email address we hold for you and the password you set up. You can also set up biometrics such as FaceID to login.' },
  { q: 'How do I access more details about my transactions?', a: 'From the homepage, select an account. From the account page, select the transaction you would like to review.' },
  { q: 'How do I set up and manage my payees?', a: 'Payees are available when you select ‘Payment’ on your account.' },
  { q: 'How do I set up and manage payments?', a: 'You can set up and manage payments from the Payments icon at the bottom of the homepage.' },
  { q: 'Where can I find more details about my account?', a: 'Select the account you would like more information on and choose ‘Account details’ from the top menu. Here you will find details of your account number, sort code, SWIFT / BIC and IBAN.' },
  { q: 'Where can I download my statements?', a: 'You can access your statements by selecting an account from the homepage and choosing ‘Account details’ from the top menu. Click on Statements and the date you require. For older statements, please contact your banker.' },
  { q: 'How do I access my settings?', a: 'To change your settings, select the icon at the top left of the homepage.' },
  { q: 'How do I send a message to my banker?', a: 'To send a message to us, select the envelope icon from the top right of the homepage and select ‘New message’.' },
]

const FAQ_ONLINE = [
  { q: 'What do I need to login to my account?', a: 'To login, you will need to enter the email address we hold for you and the password you set up. You will then need the One-Time-Passcode (OTP) sent to your phone. You must never share an OTP with anyone.' },
  { q: 'How do I set up and manage my payees?', a: 'Payees are available when you select ‘Payment’ on your account.' },
  { q: 'How do I set up and manage payments?', a: 'You can set up and manage payments from the Payments icon at the bottom of the homepage.' },
  { q: 'Where can I find more details about my account?', a: 'Select the account you would like more information on and choose ‘Account details’ from the top menu. Here you will find details of your account number, sort code, SWIFT / BIC and IBAN.' },
  { q: 'Where can I download my statements?', a: 'You can access your statements by selecting an account from the homepage and choosing ‘Account details’ from the top menu. Click on Statements and the date you require. For older statements, please contact your banker.' },
  { q: 'How do I access my settings?', a: 'To change your settings, select the icon at the top left of the homepage.' },
  { q: 'How do I send a message to my banker?', a: 'To send a message to us, select the envelope icon from the top right of the homepage and select ‘New message’.' },
]

const FAQ_CARD = [
  {
    q: 'How do I use my Hampden Bank card with Apple Pay or Google Pay?',
    a: 'For more on setting up and using your debit or charge card on your smartphone, visit',
    links: [
      { label: 'Apple Pay | Hampden Private Bank', href: '/banking/apple-pay' },
      { label: 'Google Pay | Hampden Private Bank', href: '/banking/google-pay' },
    ],
  },
  { q: 'How do I view my PIN?', a: 'To view your card’s PIN, select the card in the app, followed by ‘Card PIN’ and enter the 3-digit security number on your card’s signature strip.' },
  { q: 'Can I block my card?', a: 'Yes. You can block your card, for example, if you believe it has been compromised or misplaced. To do this, select the card followed by ‘Card block’. If you find your card you can also unblock it and start using it again. If you block your card and wish to order a new one, please contact your banker to arrange this. Blocking your card does not block your account. If you suspect your account has been compromised, please contact your banker immediately.' },
  { q: 'How do I activate my card?', a: 'Select the inactive card and then ‘Activate card’. You can also activate your card by contacting our 24-hour card help centre on 0345 601 1107.' },
  { q: 'Will I always be required to authenticate my purchases using the app?', a: 'No. Not all online purchases using your card will ask you for authentication. If authentication is required, you will be prompted on screen and a notification will appear on your smartphone asking you to authorise the purchase. You can also authenticate online card purchases by confirming a code sent to you by SMS text message.' },
  { q: 'Can I use the app to make a payment?', a: 'Not from the Card app. You can use the Banking app to make a payment from your bank account. The payee must first be set up using online banking. The Banking app is available to download from the Apple and Google Play stores.' },
  { q: 'I am not receiving notifications to authenticate my purchases. Why not?', a: 'Notifications may be turned off on your smartphone. To turn them on, use the settings menu on your smartphone and allow notifications for the Card Transact app.' },
  { q: 'What’s the difference between the Card Transact app and the Digital Banking app?', a: 'Card Transact is for managing your Hampden Bank cards and for authorising online purchases when using your card. Your Banking app is for managing your Hampden Bank accounts and allows you to view your transactions and statements, transfer money between accounts, and make payments from your account. Both apps are available from the Apple and Google Play stores.' },
]

export const TABS = [
  {
    id: 'one',
    label: 'Banking app',
    intro: 'A mobile app for managing your accounts',
    rows: [
      { icon: ICO('Ticket'), title: 'Access your accounts', copy: 'View all your accounts in one place including balances, transactions and statements' },
      { icon: ICO('Card-Tick'), title: 'Set up, manage and make payments', copy: 'Arrange one-off, regular and future-dated domestic and international payments, including standing orders' },
      { icon: ICO('Transfer'), title: 'Manage payees', copy: 'Add, amend and delete your payees' },
      { icon: ICO('Payments_2021-03-23-221129'), title: 'Transfer money', copy: 'Transfer money between your accounts' },
      { icon: ICO('alerts'), title: 'Authorise transactions', copy: 'Authorise your online and mobile banking payments' },
      { icon: ICO('Pay'), title: 'Authenticate logins', copy: 'Use the app and your smartphone to authenticate user logins' },
      { icon: ICO('contact'), title: 'Contact us', copy: 'Send messages to your banker' },
    ],
    faqs: FAQ_BANKING,
  },
  {
    id: 'two',
    label: 'Online Banking',
    intro: 'Access online banking directly from our website, using the login button above.',
    rows: [
      { icon: ICO('Accounts'), title: 'View your accounts', copy: 'Sign in to access your balances, transactions, statements and direct debits' },
      { icon: ICO('Payments_2021-03-23-221129'), title: 'Set up, make and manage payments', copy: 'Arrange one-off, regular, bulk and future-dated payments, including standing orders' },
      { icon: ICO('Ticket'), title: 'Manage payees', copy: 'Add, amend and delete your payees' },
      { icon: ICO('Transfer'), title: 'Transfer money', copy: 'Transfer money between accounts' },
      { icon: ICO('alerts'), title: 'Set up account alerts', copy: 'Receive notifications of activity on your account, for example, if your account balance goes above or below a specified amount' },
      { icon: ICO('Paperless'), title: 'Paperless statements', copy: 'Receive your statements online and reduce the use of paper' },
      { icon: ICO('contact'), title: 'Contact us', copy: 'Send secure messages directly to your banker' },
    ],
    faqs: FAQ_ONLINE,
  },
  {
    id: 'three',
    label: 'Card app',
    intro: 'The Hampden Bank card management app allows you to:',
    rows: [
      { icon: ICO('Fingerprint'), title: 'Authenticate card purchases', copy: 'Using your smartphone’s biometric security features – e.g. facial recognition or fingerprint ID' },
      { icon: ICO('Pay'), title: 'View transactions and balances', copy: 'Keep up to date with the activity on your card' },
      { icon: ICO('Card-Tick'), title: 'Activate, block and unblock your cards', copy: 'Activate your new or replacement cards' },
      { icon: ICO('Pin'), title: 'Receive a PIN reminder', copy: 'View your card’s PIN securely' },
    ],
    faqHeading: 'Need help activating the card management app?',
    faqs: FAQ_CARD,
  },
]

export const FOOTER_COLUMNS = [
  { title: 'Client Documents', links: [
    { label: 'Terms & Conditions', href: '/documents' },
    { label: 'Fees & Charges', href: '/documents#fees-and-charges' },
    { label: 'Services', href: '/documents' },
    { label: 'Guides', href: '/documents' },
    { label: 'Making a Complaint', href: '/complaints' },
    { label: 'Legal & Regulatory', href: '/documents#legal-regulatory' },
    { label: 'FSCS', href: '/fscs' },
  ]},
  { title: 'Tools', links: [{ label: 'Exchange rate calculator', href: '/exchange-rate-calculator' }] },
  { title: 'Support', links: [
    { label: 'Fraud', href: '/banking-safely' },
    { label: 'Bereavement', href: '/support-with-bereavement' },
    { label: 'Complaints', href: '/complaints' },
    { label: 'Contact us', href: '/contact-us' },
  ]},
  { title: 'Website Terms', links: [
    { label: 'Cookie Policy', href: '/cookie-policy#terms-conditions' },
    { label: 'Privacy Policy', href: '/privacy-notice#guides' },
    { label: 'Terms & Conditions', href: '/terms-conditions#services' },
    { label: 'TPP Registration', href: '/tpp' },
  ]},
]
