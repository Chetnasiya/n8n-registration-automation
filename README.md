# Google Forms Registration Automation

An automation project that connects Google Forms with n8n using Google Apps Script.

## Project Overview

This workflow automates the registration process. Whenever someone submits a Google Form:

1. Google Apps Script captures the form response.
2. The response is sent to an n8n webhook.
3. n8n sends an automated welcome email to the user.
4. An IF node checks the email domain.
5. Registration details are stored in Google Sheets:
   - Gmail and Hotmail addresses go to Sheet2.
   - Other email domains go to Sheet1.

**Note:** This is a basic email-domain classification, not verified corporate-email detection.

## Technologies Used

- Google Forms
- Google Apps Script (JavaScript)
- n8n
- Webhooks
- Gmail SMTP
- Google Sheets

## Workflow

Google Form → Apps Script → n8n Webhook → Welcome Email → IF Condition → Google Sheets

## Project Structure

```text
n8n-registration-automation/
│
├── workflow-public.json
├── Code-public.gs
├── appsscript.json
├── README.md
└── .gitignore
```

## What I Learned

- Connecting Google Forms with external automation tools.
- Using webhooks to transfer form data.
- Writing Google Apps Script to capture form responses.
- Sending automated emails using SMTP.
- Using IF conditions for data classification.
- Storing submitted data in Google Sheets.

## Security

Sensitive information such as webhook URLs, spreadsheet IDs, email addresses, and credentials has been excluded from the public files.

## Author

Created as a hands-on automation learning project.