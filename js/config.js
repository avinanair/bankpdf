/**
 * App Configuration File
 * Contains all settings, form definitions, and validation rules
 */

const CONFIG = {
  // Apps Script Deployment URL - Will be set during setup
  appsScriptUrl: localStorage.getItem('appsScriptUrl') || '',

  // Banks List
  banks: {
    'SBI': 'State Bank of India',
    'ICICI': 'ICICI Bank',
    'HDFC': 'HDFC Bank',
    'CanarBank': 'Canara Bank',
    'AxisBank': 'Axis Bank',
    'PunjabNB': 'Punjab National Bank'
  },

  // Form Types
  formTypes: {
    'RTGS': 'Real Time Gross Settlement',
    'NEFT': 'National Electronic Funds Transfer',
    'IMPS': 'Immediate Payment Service',
    'IntraBankTransfer': 'Intra-Bank Transfer',
    'StandingInstruction': 'Standing Instruction'
  },

  // Form Definitions for each bank
  formDefinitions: {
    'SBI_RTGS': {
      bankId: 'SBI',
      formType: 'RTGS',
      label: 'SBI RTGS Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'branchCode', label: 'Branch Code', type: 'text', required: true, validation: 'text' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' },
        { id: 'remarks', label: 'Remarks', type: 'textarea', required: false, validation: 'text' }
      ]
    },
    'SBI_NEFT': {
      bankId: 'SBI',
      formType: 'NEFT',
      label: 'SBI NEFT Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'branchCode', label: 'Branch Code', type: 'text', required: true, validation: 'text' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' },
        { id: 'remarks', label: 'Remarks', type: 'textarea', required: false, validation: 'text' }
      ]
    },
    'SBI_IMPS': {
      bankId: 'SBI',
      formType: 'IMPS',
      label: 'SBI IMPS Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'mobileNumber', label: 'Beneficiary Mobile (if applicable)', type: 'tel', required: false, validation: 'phone' },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' }
      ]
    },
    'SBI_IntraBankTransfer': {
      bankId: 'SBI',
      formType: 'IntraBankTransfer',
      label: 'SBI Intra-Bank Transfer',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'beneficiaryBranch', label: 'Beneficiary Branch', type: 'text', required: true, validation: 'text' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Beneficiary Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' },
        { id: 'remarks', label: 'Remarks', type: 'textarea', required: false, validation: 'text' }
      ]
    },
    'ICICI_RTGS': {
      bankId: 'ICICI',
      formType: 'RTGS',
      label: 'ICICI RTGS Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' }
      ]
    },
    'ICICI_NEFT': {
      bankId: 'ICICI',
      formType: 'NEFT',
      label: 'ICICI NEFT Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' }
      ]
    },
    'CanarBank_RTGS': {
      bankId: 'CanarBank',
      formType: 'RTGS',
      label: 'Canara Bank RTGS Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' }
      ]
    },
    'CanarBank_NEFT': {
      bankId: 'CanarBank',
      formType: 'NEFT',
      label: 'Canara Bank NEFT Application',
      fields: [
        { id: 'appDate', label: 'Application Date', type: 'date', required: true, validation: 'date' },
        { id: 'beneficiaryName', label: 'Beneficiary Name', type: 'text', required: true, validation: 'text', maxLength: 40 },
        { id: 'accountNumber', label: 'Account Number', type: 'text', required: true, validation: 'accountNumber', maxLength: 18 },
        { id: 'ifscCode', label: 'IFSC Code', type: 'text', required: true, validation: 'ifscCode', maxLength: 11 },
        { id: 'bankName', label: 'Bank Name', type: 'text', required: true, validation: 'text' },
        { id: 'transferAmount', label: 'Transfer Amount (₹)', type: 'number', required: true, validation: 'amount' },
        { id: 'purpose', label: 'Purpose of Transfer', type: 'text', required: true, validation: 'text' }
      ]
    }
  },

  // Validation Rules
  validation: {
    accountNumber: {
      pattern: /^[0-9]{9,18}$/,
      message: 'Account number must be 9-18 digits'
    },
    ifscCode: {
      pattern: /^[A-Z]{4}0[A-Z0-9]{6}$/,
      message: 'Invalid IFSC code (Format: AAAA0AAAAAA)'
    },
    amount: {
      pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
      message: 'Enter valid amount',
      min: 1,
      max: 9999999
    },
    phone: {
      pattern: /^[0-9]{10}$/,
      message: 'Phone number must be 10 digits'
    },
    date: {
      message: 'Please select a valid date'
    },
    text: {
      pattern: /^[a-zA-Z0-9\s\-.,()]*$/,
      message: 'Invalid characters in text'
    }
  },

  // Storage Keys
  storageKeys: {
    beneficiaries: 'banking_beneficiaries',
    submissions: 'banking_submissions',
    appsScriptUrl: 'appsScriptUrl',
    selectedBank: 'selected_bank',
    selectedForm: 'selected_form'
  },

  // API Actions
  apiActions: {
    GET_BENEFICIARIES: 'getBeneficiaries',
    SAVE_BENEFICIARY: 'saveBeneficiary',
    GET_FORM_TEMPLATE: 'getFormTemplate',
    SUBMIT_FORM: 'submitForm',
    GENERATE_PDF: 'generatePDF'
  },

  // Messages
  messages: {
    setupRequired: 'Please configure the Google Apps Script URL first.',
    selectBank: 'Please select a bank and form type.',
    selectBeneficiary: 'Please select or create a beneficiary.',
    fillAllFields: 'Please fill all required fields.',
    invalidInput: 'Please check the form for errors.',
    savingBeneficiary: 'Saving beneficiary...',
    beneficiarySaved: 'Beneficiary saved successfully!',
    generatingPDF: 'Generating PDF...',
    pdfReady: 'PDF is ready to download!',
    errorOccurred: 'An error occurred. Please try again.',
    networkError: 'Network error. Please check your connection.'
  }
};

// Helper function to get form definition
function getFormDefinition(bank, formType) {
  const key = `${bank}_${formType}`;
  return CONFIG.formDefinitions[key] || null;
}

// Helper function to validate input
function validateInput(value, validationType) {
  const rules = CONFIG.validation[validationType];
  if (!rules) return true;

  if (rules.pattern && !rules.pattern.test(value)) {
    return false;
  }

  if (rules.min && parseInt(value) < rules.min) {
    return false;
  }

  if (rules.max && parseInt(value) > rules.max) {
    return false;
  }

  return true;
}

// Helper function to get validation message
function getValidationMessage(validationType) {
  return CONFIG.validation[validationType]?.message || 'Invalid input';
}

// Load config from localStorage on script load
window.addEventListener('DOMContentLoaded', () => {
  const savedUrl = localStorage.getItem(CONFIG.storageKeys.appsScriptUrl);
  if (savedUrl) {
    CONFIG.appsScriptUrl = savedUrl;
  }
});
