# Banking Forms Assistant

A mobile-friendly web application to fill RTGS/NEFT/IMPS banking application forms easily with saved beneficiary data.

## Features

✅ **Easy Form Selection**
- Select bank and form type
- Support for SBI, ICICI, HDFC, Canara Bank, Axis Bank, and more

✅ **Beneficiary Management**
- Save frequently used beneficiaries
- Auto-fill form fields with saved data
- Add new beneficiaries on the fly

✅ **PDF Generation**
- Generate forms in PDF format
- Download and print ready
- Exactly matches bank form layout

✅ **Mobile Friendly**
- Fully responsive design
- Works on all devices
- Touch-friendly interface

✅ **Data Security**
- All data stored in your Google Sheet
- No third-party data storage
- Secure API communication

## Quick Start

### 1. Create Google Sheet
- Create a Google Sheet named "Banking Forms Data"
- Set up three tabs: Beneficiaries, FormTemplates, Submissions
- [Full instructions](SETUP_GUIDE.md#1-google-sheet-setup)

### 2. Set Up Google Apps Script
- Create Apps Script from the Google Sheet
- Copy code from `AppsScript_Code.gs`
- Deploy as Web app
- [Full instructions](SETUP_GUIDE.md#2-google-apps-script-setup)

### 3. Configure Frontend
- Copy Apps Script deployment URL
- Open the app at `https://avinanair.github.io/bankpdf`
- Paste URL in setup form
- [Full instructions](SETUP_GUIDE.md#4-configuration--testing)

## Usage

1. **Select Bank & Form Type**
   - Choose your bank (SBI, ICICI, etc.)
   - Choose form type (RTGS, NEFT, IMPS, etc.)

2. **Select or Create Beneficiary**
   - Choose from saved beneficiaries (auto-fills fields)
   - Or add new beneficiary

3. **Fill Form Details**
   - Complete remaining fields
   - All validations are automatic

4. **Generate & Download**
   - Click "Generate PDF"
   - Download or print the PDF
   - Submit to bank

## Architecture

```
GitHub Pages (Frontend)
    ↓ (HTTPS API)
Google Apps Script (Backend)
    ↓ (Read/Write)
Google Sheets (Database)
```

**Frontend:**
- `index.html` - Main application UI
- `js/app.js` - Application logic
- `js/appsScriptAPI.js` - API client
- `js/formGenerator.js` - Dynamic form creation
- `css/style.css` - Main styling
- `css/mobile.css` - Mobile responsive styles

**Backend:**
- `AppsScript_Code.gs` - Google Apps Script backend
- Manages Google Sheets data
- Generates PDFs
- Handles API requests

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Google Apps Script
- **Database:** Google Sheets
- **Hosting:** GitHub Pages
- **Mobile:** Fully responsive

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Form Supported

Currently supported forms:
- SBI RTGS
- SBI NEFT
- SBI IMPS
- Canara Bank RTGS

More forms can be added easily.

## Adding New Forms

1. Go to `js/config.js`
2. Add form definition to `formFields` object
3. Format: `BANKNAME_FORMTYPE: [field definitions]`

Example:
```javascript
'ICICI_NEFT': [
  { id: 'appDate', label: 'Application Date', type: 'date', required: true },
  // ... more fields
]
```

## Google Sheet Structure

### Beneficiaries Tab
```
ID | Name | Account | IFSC | Bank | Branch | Address
```

### FormTemplates Tab
```
FormID | BankName | FormType | Fields (JSON)
```

### Submissions Tab
```
Timestamp | FormID | BeneficiaryID | FormData (JSON) | Status
```

## API Endpoints

All API calls are made to the Apps Script deployment URL.

**Actions:**
- `test` - Test API connection
- `getBeneficiaries` - Fetch all beneficiaries
- `saveBeneficiary` - Save new beneficiary
- `getFormTemplate` - Get form definition
- `submitForm` - Submit form data
- `generatePDF` - Generate PDF from form data

## Error Handling

The app includes comprehensive error handling:
- Form validation (IFSC, Account number, Amount)
- API error messages
- Network error recovery
- User-friendly alert messages

## Offline Support

Currently the app requires internet connection. Future versions will include:
- Local storage of beneficiaries
- Offline form filling
- Sync when connection restored

## Security

- No sensitive data stored in frontend code
- All API calls go through Google Apps Script
- HTTPS only
- No third-party data storage
- Secure OAuth authentication with Google

## Troubleshooting

See [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting) for common issues and solutions.

## FAQ

**Q: Are my bank details secure?**
A: Yes. All data is stored only in your personal Google Sheet. We don't access or store any sensitive information.

**Q: Can I customize the forms?**
A: Yes. You can add new forms by editing the Google Sheet and `config.js`.

**Q: Does this work on mobile?**
A: Yes. The app is fully responsive and works on all devices.

**Q: Can I use this offline?**
A: Currently no, but offline support is planned.

**Q: How many banks can I add?**
A: Unlimited. Add new form templates to the Google Sheet.

## Contributing

To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - Feel free to use and modify for personal use.

## Author

Created for easily managing RTGS/NEFT banking form submissions.

## Support

For issues or questions, please open an issue on GitHub.

---

**Get Started:** [SETUP_GUIDE.md](SETUP_GUIDE.md)

**Live Demo:** https://avinanair.github.io/bankpdf
