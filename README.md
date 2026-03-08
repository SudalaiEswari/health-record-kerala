 Digital Health Platform kerala
A comprehensive, multi-lingual digital health record system prototype for the Government of Kerala. This React-based frontend showcases a secure, QR-code-powered health ID platform where citizens can store, access, and share their medical records with partner hospitals.


✨ Features
QR Health ID – Instantly generate a unique health ID with a scannable QR code (using a deterministic pattern generator).

Multi‑language Support – English, Malayalam, and Hindi translations for the entire interface.

User Dashboard – Overview of health records, vitals, appointments, emergency contacts, and profile settings.

Medical Records Management – View, add, and filter mock health records (lab reports, prescriptions, etc.).

Vitals Tracker – Display simulated vitals like heart rate, blood pressure, temperature, BMI, etc.

Emergency Contacts – Store emergency numbers and display state helplines.

Fully Responsive – Optimized for desktop, tablet, and mobile views.

Static Info Pages – About, FAQ, Contact forms (with dummy submission).

Authentication Flows – Register with OTP simulation, login with mock credentials.

🛠️ Tech Stack
React (with Hooks: useState, useEffect)

Vite – Fast build tool and development server

CSS‑in‑JS – All styles are embedded as a template string (no external CSS files)

SVG QR Code Generation – Custom algorithm creates a 21×21 QR‑like pattern based on the input string

Responsive Design – CSS Grid, Flexbox, and media queries

📁 Project Structure
text
health-record-kerala/
├── node_modules/
├── public/
├── src/
│   ├── App.jsx           # Main application component (all pages, logic, styles)
│   ├── counter.js         # (likely unused – can be removed)
│   ├── javascript.svg     # Vite default icon
│   ├── main.jsx           # Entry point, renders App
│   ├── style.css          # Minimal global styles (may be overridden by inline CSS)
│   └── vite.config.js     # Vite configuration
├── index.html             # HTML template
├── package-lock.json
├── package.json
└── .gitignore
The entire application logic, styling, and components reside in a single file (src/App.jsx) for simplicity.

🚀 Getting Started
Prerequisites
Node.js (v14 or higher) and npm installed

Installation
Clone the repository (or download the source)

bash
git clone https://github.com/your-username/health-record-kerala.git
cd health-record-kerala
Install dependencies

bash
npm install
Start the development server

bash
npm run dev
Open your browser at http://localhost:5173 (or the port shown in the terminal).

🧪 Usage
Navigation
The top navbar provides links to Home, About, Contact, FAQ, and authentication buttons.

Language switcher cycles between EN, ML, and HI.

Authentication (Mock)
Register: Fill in the form, click "Send OTP" (any 6‑digit code works), then "Verify OTP" to proceed. Accept terms and submit – you will receive a generated Health ID.

Login: Use any mobile/password combination (validation only checks non‑empty) – logs in as a demo user "Arun Kumar P.".

Dashboard
After login, you are taken to the dashboard with sections:

Overview – Health ID card, quick stats, recent records, latest vitals.

Records – List of mock medical records; you can add a new record using the "Add Record" button.

Vitals – Grid of simulated health metrics.

Appointments – Dummy upcoming appointments.

Documents – Upload area and sample documents.

Emergency – Emergency contacts and state helpline numbers.

Profile – Edit profile information (changes are not persisted).

Static Pages
About – Mission, statistics, technology overview.

FAQ – Expandable Q&A list.

Contact – Contact details and a dummy contact form.

🔧 Customization
Add/Modify Districts – Edit the DISTRICTS array in App.jsx.

Change Blood Groups – Edit the BLOOD_GROUPS array.

Add More Records – Extend the RECORDS array.

Update Translations – Modify the T object for additional languages.

QR Pattern – Adjust generateQRPattern for different sizes or patterns.

Styling – The entire CSS is in the css template literal at the top of App.jsx. Modify it to change colors, spacing, etc.

🧠 How It Works
State Management – Simple React hooks (useState) manage page, language, user, form inputs, modals, etc.

Routing – No external router; a page state variable conditionally renders the active component.

Language – The active language (lang) selects the correct translation object from T.

QR Code – generateQRPattern creates a deterministic 21×21 grid based on the input string. Finder patterns (position detection patterns) are hard‑coded; data cells use a hash of the input and a pseudo‑random pattern.

📝 Future Improvements (Backend / Production)
Integrate with a real backend (Node.js / Django) and database (PostgreSQL / MongoDB).

Implement proper authentication (JWT, OTP via SMS gateway).

Store actual medical records and documents (cloud storage).

Add role‑based access (patients, doctors, hospitals).

Use a standard QR code library (qrcode.react) for compliance.

Replace mock data with API calls.

Implement end‑to‑end encryption for sensitive health data.

📄 License
This project is for demonstration purposes only. You are free to use and modify the code under the MIT License.

📞 Contact
For queries or contributions, please reach out via the contact form on the demo site or open an issue on GitHub.
Screenshots
<img width="1920" height="1080" alt="Screenshot (177)" src="https://github.com/user-attachments/assets/242b3d97-5ad4-4e2b-93a9-ba6fbb673c38" />
<img width="1920" height="1080" alt="Screenshot (178)" src="https://github.com/user-attachments/assets/83fce055-0f55-4203-a697-f984f3a9c8f6" />
<img width="1920" height="1080" alt="Screenshot (179)" src="https://github.com/user-attachments/assets/5bf40fd5-ae61-4224-8852-13d02419a03b" />
<img width="1920" height="1080" alt="Screenshot (181)" src="https://github.com/user-attachments/assets/a79bbba2-e4a5-4a8d-8f04-5e0924626cac" />
<img width="1920" height="1080" alt="Screenshot (185)" src="https://github.com/user-attachments/assets/f7564585-e542-400f-861f-96b544a714e9" />






Health Record Kerala – A Government of Kerala Initiative
Secure · Portable · Always Accessible

