# Email Sender

A simple full-stack web app that **generates and sends emails using AI**.  
You can type a short prompt, let AI write the email, edit it, and then send it to one or more recipients.

---

## Features
- **AI Email Generation** – Create emails from a short prompt using the Groq AI API.
- **Editable Output** – Make changes before sending.
- **Multiple Recipients** – Send to one or more email addresses.
- **Gmail Integration** – Uses Gmail SMTP for sending emails.

---

##  Tech Stack
**Frontend:** Next.js (React)  
**Backend:** Node.js + Express  
**AI:** Groq API (LLaMA-3 model)  
**Email Sending:** Nodemailer (Gmail SMTP)

---

##  Installation

### Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-email-sender.git
cd ai-email-sender
```

```bash
npm install
```

## Create a .env file in the root folder and add:
GROQ_API_KEY=your_groq_api_key_here
SMTP_EMAIL=your_gmail_address@gmail.com
SMTP_PASS=your_gmail_app_password

** Note: ** You must enable App Passwords in Gmail to use SMTP_PASS.
Go to: Google App Passwords to create one.

