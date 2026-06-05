/* ════════════════════════════════════════════════
   data.js — Default seed data & constants
════════════════════════════════════════════════ */

const AVAIL_OPTS = ["Available", "Unavailable", "Sick", "Leave", "Day off"];
const SLOTS      = ["Morning", "Afternoon", "Extra"];
const EXP_CATS   = ["Equipment","Fuel","Accommodation","Marketing","Staff Costs","Repairs & Maintenance","Admin & Office","Insurance","Software & Tools","Other"];
const EXP_TYPES  = ["Income", "Expense"];
const PWD        = "admin123";

const DEF_INSTRUCTORS = [
  { id:1, name:"Ruan",  phone:"+27 82 111 1111", email:"ruan@example.com",  qualification:"IKO Instructor",       hourlyRate:250, active:true, payNotes:"Negotiated individually." },
  { id:2, name:"Mike",  phone:"+27 82 222 2222", email:"mike@example.com",  qualification:"Senior Instructor",    hourlyRate:220, active:true, payNotes:"Negotiated individually." },
  { id:3, name:"Sarah", phone:"+27 82 333 3333", email:"sarah@example.com", qualification:"Assistant Instructor", hourlyRate:240, active:true, payNotes:"Negotiated individually." },
];

const DEF_STRUCTS = [
  { id:1, name:"Private 1-day lesson",  pricingType:"Fixed",  days:1, hoursPerDay:3, unitPrice:3400, active:true },
  { id:2, name:"Private 2-day course",  pricingType:"Fixed",  days:2, hoursPerDay:3, unitPrice:6300, active:true },
  { id:3, name:"Private 3-day course",  pricingType:"Fixed",  days:3, hoursPerDay:3, unitPrice:9200, active:true },
  { id:4, name:"Group 1-day lesson",    pricingType:"Fixed",  days:1, hoursPerDay:3, unitPrice:2500, active:true },
  { id:5, name:"Group 2-day course",    pricingType:"Fixed",  days:2, hoursPerDay:3, unitPrice:5000, active:true },
  { id:6, name:"Extra hour",            pricingType:"Hourly", days:0, hoursPerDay:1, unitPrice:900,  active:true },
  { id:7, name:"Extra day",             pricingType:"Hourly", days:1, hoursPerDay:3, unitPrice:3400, active:true },
  { id:8, name:"Equipment rental",      pricingType:"Hourly", days:0, hoursPerDay:0, unitPrice:500,  active:true },
  { id:9, name:"Custom charge",         pricingType:"Custom", days:0, hoursPerDay:0, unitPrice:0,    active:true },
];

const DEF_CLIENTS = [
  { id:1, firstName:"Anna", lastName:"Meyer",   phone:"+27 82 000 0000", email:"anna@example.com",  country:"Germany",        experience:"Complete beginner",  privacyConsent:true,  gender:"Female", marketingSource:"Google",    travelReason:"Holiday",          wantsNewsletter:true,  waiverSigned:true,  emergencyContact:"Klaus +49 170 000"      },
  { id:2, firstName:"Ben",  lastName:"Smith",   phone:"+44 7700 000000", email:"ben@example.com",   country:"United Kingdom", experience:"Can water start",    privacyConsent:true,  gender:"Male",   marketingSource:"Instagram", travelReason:"Kitesurfing trip",  wantsNewsletter:false, waiverSigned:false, emergencyContact:""                       },
  { id:3, firstName:"Lisa", lastName:"Van Dyk", phone:"+27 83 000 0000", email:"lisa@example.com",  country:"South Africa",   experience:"Tried once before", privacyConsent:true,  gender:"Female", marketingSource:"Referral",  travelReason:"Local resident",    wantsNewsletter:true,  waiverSigned:true,  emergencyContact:"Jan +27 82 555 0000"    },
];

const DEF_BOOKINGS = [
  { id:1, lineItems:[{id:101,description:"Private 2-day course",quantity:1,unitPrice:6300}], payments:[{id:201,date:"2026-01-05",amount:3150,method:"EFT",notes:"Deposit"}],      reference:"CK-2026-0001", bookingSource:"Website",  clientIds:[1], lessonType:"Private 2-day course", bookingType:"Private", firstLessonDate:"2026-01-12", slot:"Morning",   startTime:"10:00", instructor:"Ruan", status:"Deposit paid", totalPrice:6300, depositPaid:3150, location:"Main Beach Langebaan", bookedHours:3, completedHours:2,   instructorPaid:false, paymentDate:"", paymentMethod:"EFT",  voucherCode:"" },
  { id:2, lineItems:[{id:102,description:"Private 1-day lesson",quantity:1,unitPrice:3400}], payments:[{id:202,date:"2026-01-06",amount:3400,method:"Card",notes:"Full payment"}], reference:"CK-2026-0002", bookingSource:"Walk-in",  clientIds:[2], lessonType:"Private 1-day lesson", bookingType:"Private", firstLessonDate:"2026-01-12", slot:"Afternoon", startTime:"13:30", instructor:"Ruan", status:"Completed",   totalPrice:3400, depositPaid:3400, location:"Shark Bay",            bookedHours:3, completedHours:3,   instructorPaid:false, paymentDate:"", paymentMethod:"Card", voucherCode:"" },
  { id:3, lineItems:[{id:103,description:"Private 3-day course",quantity:1,unitPrice:9200}], payments:[{id:203,date:"2026-01-07",amount:4600,method:"EFT",notes:"Deposit"}],      reference:"CK-2026-0003", bookingSource:"WhatsApp", clientIds:[3], lessonType:"Private 3-day course", bookingType:"Private", firstLessonDate:"2026-01-12", slot:"Morning",   startTime:"09:00", instructor:"Mike", status:"Deposit paid", totalPrice:9200, depositPaid:4600, location:"Main Beach Langebaan", bookedHours:3, completedHours:1.5, instructorPaid:false, paymentDate:"", paymentMethod:"EFT",  voucherCode:"" },
];

const DEF_AVAIL = [
  { date:"2026-01-12", instructor:"Ruan",  status:"Available" },
  { date:"2026-01-12", instructor:"Mike",  status:"Available" },
  { date:"2026-01-12", instructor:"Sarah", status:"Day off"   },
  { date:"2026-01-18", instructor:"Ruan",  status:"Day off"   },
  { date:"2026-01-22", instructor:"Mike",  status:"Sick"      },
];

const DEF_VOUCHERS = [
  { id:1, code:"VOUCHER-001", buyerName:"Emma Brown", value:3400, soldDate:"2026-01-05", redeemed:false, redeemedBookingRef:"" },
  { id:2, code:"VOUCHER-002", buyerName:"Tom Wilson",  value:6300, soldDate:"2026-01-08", redeemed:true,  redeemedBookingRef:"CK-2026-0002" },
];

const DEF_INSTPAY  = []; // { id, instructorId, date, amount, type:"Advance"|"Payment", notes }
const DEF_EXPENSES = []; // { id, date, type, category, description, amount, reference, vatIncluded, paidBy }
