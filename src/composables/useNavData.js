import Demat from '../assets/images/Demat_1.png';
import insurance from '../assets/images/insurance_1.png';
import mf from '../assets/images/mf_1.png';
import nps from '../assets/images/Demat_1.png';

export const mainMenuCategories = ["DP", "PMI", "MF", "EDTS", "HR", "Insurance"];

export const menuData = [
  // DP Entries
  { "mainmenu": "DP", "sub": "Entry", "screen": "Call Alert", "icon": "bell" },
  {
    "mainmenu": "DP",
    "sub": "Entry",
    "screen": "Payin Cheque Edit Screen",
    "icon": "pencil-edit"
  },
  {
    "mainmenu": "DP",
    "sub": "Entry",
    "screen": "Payin Process",
    "icon": "sync"
  },
  {
    "mainmenu": "DP",
    "sub": "Entry",
    "screen": "Physical Received Entry",
    "icon": "wallet"
  },
  {
    "mainmenu": "DP",
    "sub": "Entry",
    "screen": "CTCL User Information Entry Screen",
    "icon": "user-edit"
  },
  {
    "mainmenu": "DP",
    "sub": "Report",
    "screen": "T7 HO Sold Report",
    "icon": "chart-bar"
  },
  {
    "mainmenu": "DP",
    "sub": "Report",
    "screen": "Payin Processed Report",
    "icon": "file-check"
  },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Business Partner Query", "icon": "search-user" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "CC Calendar Details", "icon": "calendar" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "ISIN Query", "icon": "search-plus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "List of Negative Balance", "icon": "list-minus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Negative Balance Status", "icon": "exclamation-circle" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Transmission Help Screen", "icon": "question-circle" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Statement Cancellation", "icon": "file-times" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Statement of Holdings", "icon": "briefcase" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "DP A/C Opening Requirements", "icon": "info-circle" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Trading and Demat Circulars", "icon": "megaphone" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Rquest Status Report", "icon": "chart-line" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "DP Entry", "icon": "input" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Aadhaar Verification Request", "icon": "id-card" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "e-Acopening Entry - CustID Wise", "icon": "user-plus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Client Modification e-kyc Entry", "icon": "user-edit" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Annexure LA Inward", "icon": "download" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Annexure LA Book Request", "icon": "book" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Billing", "icon": "receipt" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Demat Entry(new version)", "icon": "box" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Equity Demat", "icon": "percentage" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "MF Demat", "icon": "database" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Remat", "icon": "refresh" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Repurchase", "icon": "shopping-cart" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Redemption", "icon": "external-link" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Reconversion", "icon": "sync" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Annexure LateFee Entry", "icon": "clock" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Statement Request", "icon": "file-export" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "A/C Opening", "icon": "user-plus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Client Modification Entry", "icon": "user-edit" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "KRA Entry", "icon": "verified" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Application Stock(A/C Open)", "icon": "home" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "A/C Closing", "icon": "user-minus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Payment Request through SMS", "icon": "comments" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "UPI Payment Request", "icon": "mobile" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "DP Prepaid Service Payment Request", "icon": "credit-card" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Margin UnPledge Creation", "icon": "unlock" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Margin Pledge Creation", "icon": "lock" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Billing Extra Amount", "icon": "plus-circle" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "HDFC Billing Instrument Upload", "icon": "upload" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "DP Reconciliation Waiting Report", "icon": "history" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "CKYC ENTRY", "icon": "id-card" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "DDPI Activation", "icon": "check-shield" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "DDPI DeActivation", "icon": "shield" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Bulk Equity Demat Entry", "icon": "copy" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Annexure LA Entry", "icon": "file-edit" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Trans Charges Reduction", "icon": "arrow-down" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "NRI A/C Opening Entry", "icon": "globe" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "EIA A/C OPENING ENTRY", "icon": "desktop" },
  { "mainmenu": "DP", "sub": "Report", "screen": "A/C Open Scheme Wise Count Report", "icon": "chart-pie" },
  { "mainmenu": "DP", "sub": "Report", "screen": "DP Query Report", "icon": "search" },
  { "mainmenu": "DP", "sub": "Report", "screen": "AC Opening", "icon": "user-plus" },
  { "mainmenu": "DP", "sub": "Report", "screen": "eAC Opening", "icon": "desktop" },
  { "mainmenu": "DP", "sub": "Report", "screen": "eAc Opening Self", "icon": "user" },
  { "mainmenu": "DP", "sub": "Report", "screen": "AC Closing", "icon": "user-minus" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Billing", "icon": "receipt" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Demat", "icon": "box" },
  { "mainmenu": "DP", "sub": "Report", "screen": "MF Demat", "icon": "database" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Remat", "icon": "refresh" },
  { "mainmenu": "DP", "sub": "Report", "screen": "MF Redemption", "icon": "external-link" },
  { "mainmenu": "DP", "sub": "Report", "screen": "MF Reconversion", "icon": "sync" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Repurchase", "icon": "shopping-bag" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Client Modification", "icon": "user-edit" },
  { "mainmenu": "DP", "sub": "Report", "screen": "ekyc Client Modification", "icon": "check-circle" },
  { "mainmenu": "DP", "sub": "Report", "screen": "DP Reports", "icon": "copy" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Day/Status Report", "icon": "calendar-times" },
  { "mainmenu": "DP", "sub": "Report", "screen": "DP Payment Request", "icon": "credit-card" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Query Report", "icon": "filter" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Ack.No wise/Query Screen", "icon": "tag" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Panno wise", "icon": "id-card" },
  { "mainmenu": "DP", "sub": "Report", "screen": "DPID ClntID wise", "icon": "key" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Trading Code wise", "icon": "code" },
  { "mainmenu": "DP", "sub": "Report", "screen": "IEPCustid wise", "icon": "briefcase" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Cancel Request Status", "icon": "exclamation-triangle" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Cancelled Report", "icon": "trash" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Margin Pledge Waiting NSDL Process", "icon": "lock" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Excel Download", "icon": "file-excel" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Action Taken by branch for Rejected Documents", "icon": "directions" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Margin UnPledge Waiting NSDL Process", "icon": "lock-open" },
  { "mainmenu": "DP", "sub": "Report", "screen": "Client id Wise Freeze Details Verification", "icon": "shield" },
  { "mainmenu": "DP", "sub": "Report", "screen": "EIA A/C OPENING DAYWISE REPORT", "icon": "history" },
  { "mainmenu": "DP", "sub": "Report", "screen": "EIA A/C- WAITING FOR APPLICATION SCANNING", "icon": "print" },
  { "mainmenu": "DP", "sub": "Report", "screen": "KRA Registration Check", "icon": "verified" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Demat Account Opening", "icon": "user-plus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Demat Account Closing", "icon": "user-minus" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Nomination Registration", "icon": "user-check" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Transposition Request", "icon": "exchange-alt" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Pledge Creation", "icon": "lock" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Pledge Invocation", "icon": "unlock" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Demat Request", "icon": "box" },
  { "mainmenu": "DP", "sub": "Entry", "screen": "Remat Request", "icon": "refresh" },

  // PMI Entries
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Ack Request Entry", "icon": "send" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Event Data Entry", "icon": "calendar-plus" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Financial Fitness Entry(FFR)", "icon": "heart-fill" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "PMI BO ENTRY", "icon": "building" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Deposit", "icon": "download" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "MF Physical", "icon": "file" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "MF e-Physical (MFD)", "icon": "cloud-upload" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "MF Exchange Platform(MFSS)", "icon": "sort-alt" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "SGB", "icon": "percentage" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "iMandate Registration", "icon": "check-square" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Bonds Physical", "icon": "book" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "E-Bonds", "icon": "tablet" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "IPO", "icon": "star" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Offer For Sale Entry", "icon": "tag" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "PMI DOCUMENT ENTRY", "icon": "file-import" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Life Insurance Inward Shriram", "icon": "shield" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Life Insurance Inward", "icon": "shield" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Life Insurance Application", "icon": "id-card" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Life Insurance Renewal", "icon": "replay" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Deposit Franchisee", "icon": "users" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Mutualfund Franchisee", "icon": "briefcase" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Bonds Franchisee", "icon": "wallet" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "ITR Receipt", "icon": "receipt" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Updation of Folio Against Customer Id Screen", "icon": "user-edit" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "MFSS Branch Level Confirmation", "icon": "check-circle" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "MFSS Client Query Screen", "icon": "search-plus" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "MFSS Entry Status Report", "icon": "check-circle" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Trading - BROKERAGE REDUCTION 2ND-LVL & DAILY RPT", "icon": "percentage" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Trading - BROKERAGE REDUCTION REQUEST SCREEN", "icon": "file-edit" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Creation Report", "icon": "plus-circle" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Marketing Data", "icon": "megaphone" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Updation Report", "icon": "sync" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Customer ID Creation", "icon": "user-plus" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Customer ID Updation", "icon": "user-edit" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Your Branch Customer ID to be Merged", "icon": "sitemap" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Financial Planner Entry", "icon": "wallet" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Financial Planner Report", "icon": "chart-line" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Customer Event Extract Report", "icon": "database" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Customer Event Report", "icon": "calendar" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Customer ID Search", "icon": "search" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Dash Board Report", "icon": "th-large" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "New Cust. Dash Board", "icon": "chart-bar" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Performance Report", "icon": "bolt" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Productwise Client Report", "icon": "objects-column" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Companywise Extract", "icon": "building" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Customer Relationship Management (CRM)", "icon": "heart" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Day wise Extract Report", "icon": "history" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Duplicate Ack. Print", "icon": "print" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "E-Debt NCD Allotment Status Report", "icon": "info-circle" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Event Data Report", "icon": "list" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "IIP Report", "icon": "file-pdf" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Last 3 Years Income Reports", "icon": "chart-pie" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "PMI Document Reports", "icon": "folder-open" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "PMI Query Report", "icon": "search-plus" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "PMI Reports", "icon": "copy" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Day/Status Report", "icon": "calendar-check" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Ack.No wise", "icon": "tag" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Panno wise", "icon": "id-card" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "IepcustId without Date", "icon": "id-card" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "IepcustId Datewise", "icon": "calendar-plus" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Entrydatewise Cancellation", "icon": "calendar-minus" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Cancellation Datewise", "icon": "trash" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Physical Courier Print", "icon": "envelope" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Cart Pending Report", "icon": "shopping-cart" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "iMandate Pending Report", "icon": "clock" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "iMandate Registration Report", "icon": "check-square" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Renewal Reminder for Deposit", "icon": "bell" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "SIP Renewal Reminder", "icon": "refresh" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Status Report", "icon": "align-left" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Comprehensive Performance Report (CPR)", "icon": "sliders-h" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "DigiTrade Activation Report", "icon": "mobile" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "MF Investor Portfolio", "icon": "briefcase" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Social Media/Web Lead", "icon": "share-alt" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "STRI Registration Report", "icon": "file-check" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "GIP Analyser", "icon": "compass" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Ack Request Report", "icon": "inbox" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Common Infor. Reports", "icon": "info" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "FD Interest Rate Reports", "icon": "percentage" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "E-Debt/IPO/SGB Entry Status Report", "icon": "bookmark" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Client Count Report", "icon": "users" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Project Initiation", "icon": "rocket" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Task Assignment", "icon": "tasks" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Milestone Tracking", "icon": "flag" },
  { "mainmenu": "PMI", "sub": "Entry", "screen": "Resource Allocation", "icon": "users" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Project Dashboard", "icon": "th-large" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Resource Utilization", "icon": "chart-pie" },
  { "mainmenu": "PMI", "sub": "Report", "screen": "Budget vs Actual", "icon": "chart-bar" },

  // MF (Mutual Fund) entries
  { "mainmenu": "MF", "sub": "Entry", "screen": "MF Purchase Entry", "icon": "shopping-cart" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "MF Redemption Entry", "icon": "external-link" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "MF Switch Entry", "icon": "sync" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "SIP Registration", "icon": "calendar-plus" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "SWP Registration", "icon": "calendar-minus" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "STP Registration", "icon": "calendar-check" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "Folio Creation", "icon": "folder-plus" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "Nomination Entry", "icon": "user" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "PAN KYC Verification", "icon": "id-card" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "Fatca Declaration", "icon": "file-check" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "Lumpsum Entry", "icon": "money-bill" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "Dividend Payout Entry", "icon": "gift" },
  { "mainmenu": "MF", "sub": "Entry", "screen": "Dividend Reinvestment", "icon": "refresh" },
  { "mainmenu": "MF", "sub": "Report", "screen": "Portfolio Summary", "icon": "chart-pie" },
  { "mainmenu": "MF", "sub": "Report", "screen": "Transaction History", "icon": "history" },
  { "mainmenu": "MF", "sub": "Report", "screen": "SIP Running Report", "icon": "calendar" },
  { "mainmenu": "MF", "sub": "Report", "screen": "SIP Missed Payment", "icon": "exclamation-circle" },
  { "mainmenu": "MF", "sub": "Report", "screen": "Capital Gain Statement", "icon": "chart-line" },
  { "mainmenu": "MF", "sub": "Report", "screen": "Dividend History", "icon": "list" },
  { "mainmenu": "MF", "sub": "Report", "screen": "Folio Wise Holding", "icon": "database" },
  { "mainmenu": "MF", "sub": "Report", "screen": "AMC Wise Summary", "icon": "building" },
  { "mainmenu": "MF", "sub": "Report", "screen": "Category Wise Allocation", "icon": "pie-chart" },
  { "mainmenu": "MF", "sub": "Report", "screen": "MIS Reports", "icon": "file-pdf" },

  // EDTS (Electronic Data Transfer System) entries
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "File Upload", "icon": "upload" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Data Mapping", "icon": "sitemap" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "File Validation", "icon": "check-circle" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Data Transformation", "icon": "sync" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Schedule Transfer", "icon": "clock" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "SFTP Configuration", "icon": "cog" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "API Endpoint Setup", "icon": "link" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Data Encryption", "icon": "lock" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "File Format Converter", "icon": "exchange-alt" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Bulk Data Export", "icon": "file-export" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Data Compression", "icon": "compress" },
  { "mainmenu": "EDTS", "sub": "Entry", "screen": "Error Handling Rules", "icon": "exclamation-triangle" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Transfer Log", "icon": "list-alt" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Failed Transfers", "icon": "times-circle" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Success Summary", "icon": "check-square" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Data Integrity Report", "icon": "shield" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Bandwidth Usage", "icon": "signal" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Peak Hours Analysis", "icon": "chart-bar" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "File Size Analytics", "icon": "chart-pie" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Partner Wise Transfer", "icon": "users" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Daily Transfer Summary", "icon": "calendar" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Weekly Comparison", "icon": "chart-line" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Error Trend Analysis", "icon": "trending-down" },
  { "mainmenu": "EDTS", "sub": "Report", "screen": "Data Quality Score", "icon": "star" },

  // HR Entries
  { "mainmenu": "HR", "sub": "Entry", "screen": "Employee Attendance Entry", "icon": "user-check" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Employee Internal Transfer Entry", "icon": "users" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Employee Resigned Entry", "icon": "user-minus" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "New Employee Entry", "icon": "user-plus" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Employee Attendance Report", "icon": "calendar-check" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Employee Internal Transfer Report", "icon": "sync" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Employee Resigned Report", "icon": "history" },
  { "mainmenu": "HR", "sub": "Report", "screen": "New Employee Report", "icon": "id-card" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Form-Q Attendance Register", "icon": "book" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Voucher Employee Report", "icon": "ticket" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Leave Application", "icon": "calendar" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Salary Advance", "icon": "money-bill" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Reimbursement Claim", "icon": "wallet" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Training Registration", "icon": "book" },
  { "mainmenu": "HR", "sub": "Entry", "screen": "Appraisal Entry", "icon": "star" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Leave Balance", "icon": "calendar-check" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Salary Slip", "icon": "file-pdf" },
  { "mainmenu": "HR", "sub": "Report", "screen": "Tax Declaration", "icon": "receipt" },

  // Insurance Entries
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Daywise Report", "icon": "calendar" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Fresh Entry", "icon": "plus-circle" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "GI Claim Entry", "icon": "medkit" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "GI Claim Report", "icon": "file-medical" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Renewal Entry", "icon": "history" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "EBI - Insurance Company website", "icon": "globe" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Individual Ranking Report", "icon": "sort-amount-up" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Insurance Daywise/Cancellation Reports", "icon": "calendar-times" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Inward Detail Report", "icon": "list" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Inward Pending Only", "icon": "clock" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Inward Completed - Application Pending", "icon": "hourglass" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Inward Completed - Application Completed", "icon": "check-circle" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Application Daywise Report", "icon": "file-pdf" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Cancellation Report", "icon": "trash" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Other Report", "icon": "info-circle" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Renewal Credited", "icon": "wallet" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "FYR Report", "icon": "chart-bar" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "ECS Rejection Report", "icon": "exclamation-triangle" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Waiting For InForce Status Report", "icon": "shield" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Waiting For Application Re-Entry Process", "icon": "sync" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Online Ack No", "icon": "tag" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "IEP Customer ID Policy Wise", "icon": "id-card" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Need Analyser Pending", "icon": "search-minus" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Need Analyser Report", "icon": "chart-pie" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "IEP Customer ID Renewal Wise", "icon": "refresh" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Insurance inward Report", "icon": "inbox" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Insurance Persistency Report", "icon": "bolt" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Insurance Query Report", "icon": "search-plus" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Life Insurance - Comprehensive", "icon": "heart-fill" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Renewal Reminder", "icon": "bell" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Service Request Entry", "icon": "cog" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Service Request Report", "icon": "copy" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Waiting for Application Scanning", "icon": "print" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Waiting For Audio/Video Upload", "icon": "video" },
  { "mainmenu": "Insurance", "sub": "Report", "screen": "Waiting for Temp. Receipt scanning", "icon": "images" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Health Insurance Entry", "icon": "heart-fill" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Motor Insurance Entry", "icon": "car" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Travel Insurance Entry", "icon": "plane" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Home Insurance Entry", "icon": "home" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "Term Insurance Entry", "icon": "shield" },
  { "mainmenu": "Insurance", "sub": "Entry", "screen": "ULIP Entry", "icon": "chart-line" },

  // Courier Entries
  { "mainmenu": "Courier", "sub": "Entry", "screen": "Courier Inward Entry", "icon": "inbox" },
  { "mainmenu": "Courier", "sub": "Entry", "screen": "Courier Inward Received Entry", "icon": "check-square" },
  { "mainmenu": "Courier", "sub": "Entry", "screen": "Courier Outward Entry/Updation", "icon": "send" },
  { "mainmenu": "Courier", "sub": "Entry", "screen": "Courier Outward POD Entry", "icon": "map-marker" },
  { "mainmenu": "Courier", "sub": "Entry", "screen": "Courier Return Entry", "icon": "undo" },
  { "mainmenu": "Courier", "sub": "Entry", "screen": "Outward Billing Entry", "icon": "receipt" },
  { "mainmenu": "Courier", "sub": "Report", "screen": "Courier Inward Reports", "icon": "file-import" },
  { "mainmenu": "Courier", "sub": "Report", "screen": "Courier Outward Cancellation", "icon": "trash" },
  { "mainmenu": "Courier", "sub": "Report", "screen": "Courier Outward Reports", "icon": "file-export" },
  { "mainmenu": "Courier", "sub": "Report", "screen": "Courier Return/Cancel Reports", "icon": "exclamation-circle" },

  // NRI Entries
  { "mainmenu": "NRI", "sub": "Entry", "screen": "Data Acquisition", "icon": "globe" },
  { "mainmenu": "NRI", "sub": "Report", "screen": "Data Acquisition", "icon": "database" },

  // AlternateChannel Entries
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "SUBSCRIBER CHANGE REQUEST/WITHDRWAL", "icon": "user-edit" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Subscriber Contribution", "icon": "wallet" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Subscriber Inward Entry", "icon": "download" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Subscriber Tier II Registration", "icon": "id-card" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "PFRDA NPS BO Daywise Report", "icon": "calendar" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Payin Process", "icon": "sync" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Payin Processed Report", "icon": "file-check" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "ITR Receipt Entry", "icon": "receipt" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "ITR STATUS & IMAGE UPLOAD", "icon": "image" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Pran Shifting Data Upload", "icon": "cloud-upload" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "AP CUB Smd Brokerage Share File Upload", "icon": "file-excel" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "AP Exchange Code Update", "icon": "code" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Business Partner Master Entry", "icon": "sitemap" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "CORPORATE CHARGES/SHARING ENTRY", "icon": "percentage" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Corporate Registration Entry Screen", "icon": "building" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Corporate Registration Update Screen", "icon": "refresh" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Franchsiee - Advertisement Upload Screen", "icon": "megaphone" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "JOB PROCESS", "icon": "cog" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "NPS CHARGES/SHARING ENTRY", "icon": "money-bill" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "NPS PAN Change", "icon": "user-plus" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "PAN-Price Based Link Entry Screen", "icon": "link" },
  { "mainmenu": "AlternateChannel", "sub": "Entry", "screen": "Physical-AP Brokerage Details Update", "icon": "pencil" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Pran Shifting Data Report", "icon": "history" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "AP SMD Data", "icon": "database" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Brokerage Details Report", "icon": "chart-bar" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Business Partner Corporate Report", "icon": "briefcase" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Business Partner Master Report", "icon": "users" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Business Partner Product Wise Enrolled Summary", "icon": "objects-column" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Business Partner Registration Report", "icon": "list" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Business Partner Report", "icon": "file" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Bussiness Detail Upload Screen", "icon": "upload" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Corporate Registration Summary Report", "icon": "chart-pie" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "CUB-Corporate Upload Screen", "icon": "desktop" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "DigiTrade Summary Report", "icon": "mobile" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "DP referral Link Generation", "icon": "share-alt" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "Franchsiee - Advertisement View/Remove Report", "icon": "eye" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "NPS BANK QR/CHEQUE APPROVAL", "icon": "check-circle" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "NPS CHARGES / SHARING REPORT", "icon": "copy" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "NPS EMAIL SENT TO CRAFC/SUBSCRIBER", "icon": "envelope" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "NPS ONLINE REGISTRATION REPORT", "icon": "globe" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "NPS Registration Report", "icon": "verified" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "NPS Stage Status Report", "icon": "align-left" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "PAN-MIS", "icon": "info-circle" },
  { "mainmenu": "AlternateChannel", "sub": "Report", "screen": "PAN-Price Based Link Report Screen", "icon": "external-link" }
];

export function useNavData() 
{   
  const menuConfig = {  
    'DP': { 
      icon: 'pi pi-wallet', 
      desc: 'Depository Participant Services' 
    },
    'PMI': { 
      icon: 'pi pi-briefcase', 
      desc: 'Project Management Intelligence' 
    },
    'Insurance': { 
      icon: 'pi pi-shield', 
      desc: 'Insurance Inward & Reports' 
    },
    'AlternateChannel': { 
      icon: 'pi pi-sitemap', 
      desc: 'NPS & Digital Channels' 
    },
    'MF': { 
      icon: 'pi pi-chart-pie', 
      desc: 'Mutual Fund Services' 
    },
    'EDTS': { 
      icon: 'pi pi-file-edit', 
      desc: 'Electronic Data Transfer System' 
    },
    'Courier': { 
      icon: 'pi pi-box', 
      desc: 'Logistics & Inward' 
    },
    'HR': { 
      icon: 'pi pi-users', 
      desc: 'Human Resources' 
    },
    'NRI': { 
      icon: 'pi pi-globe', 
      desc: 'Non-Resident Indian Services' 
    }
  };

  // First, group all menu items by mainmenu
  const groupedByMainMenu = menuData.reduce((acc, item) => {
    const { mainmenu, sub, screen, icon } = item;
    
    if (!acc[mainmenu]) {
      acc[mainmenu] = {
        id: mainmenu.toLowerCase().replace(/\s+/g, '-'),
        label: mainmenu,
        icon: menuConfig[mainmenu]?.icon || Demat,
        desc: menuConfig[mainmenu]?.desc || 'System Module',
        sections: {}
      };
    }

    if (!acc[mainmenu].sections[sub]) {
      acc[mainmenu].sections[sub] = {
        title: sub,
        links: []
      };
    }

    acc[mainmenu].sections[sub].links.push({
      t: screen,
      i: icon ? `pi pi-${icon}` : 'pi pi-file',
      path: `/${mainmenu}/${sub}/${screen}`.replace(/\s+/g, '-'),
      slug: screen.toLowerCase().replace(/\s+/g, '-')
    });

    return acc;
  }, {});

  // Create an array of main menu items in the specified order
  const orderedMainMenus = mainMenuCategories.map(category => {
    // Find the category in groupedByMainMenu (case-insensitive comparison)
    const foundKey = Object.keys(groupedByMainMenu).find(
      key => key.toLowerCase() === category.toLowerCase()
    );
    
    if (foundKey && groupedByMainMenu[foundKey]) {
      const menuItem = groupedByMainMenu[foundKey];
      return {
        ...menuItem,
        sections: Object.values(menuItem.sections)
      };
    }
    return null;
  }).filter(Boolean); // Remove any null values

  // Also include any other main menus that might not be in mainMenuCategories
  const otherMenus = Object.keys(groupedByMainMenu)
    .filter(key => !mainMenuCategories.some(
      cat => cat.toLowerCase() === key.toLowerCase()
    ))
    .map(key => ({
      ...groupedByMainMenu[key],
      sections: Object.values(groupedByMainMenu[key].sections)
    }));

  // Combine ordered menus with other menus
  const formattedLinks = [...orderedMainMenus, ...otherMenus];

  const NAV = [
    {       
      links: formattedLinks
    } 
  ];

  const allLinks = formattedLinks;
  const findById = (id) => allLinks.find(l => l.id === id);

  return { NAV, allLinks, findById };
}