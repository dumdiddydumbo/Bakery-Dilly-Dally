/* SETTINGS: the only file to edit for contact and ordering options. */
const CONFIG = {
  // How orders reach the bakery:
  //  "dm"       writes the order out, ready to paste into an Instagram DM (works with no setup)
  //  "form"     sends it to formEndpoint (e.g. a free Formspree address), which emails it to you
  //  "google"   sends it straight to a Google Form (run google-form-setup.gs once, then paste the googleForm line it prints)
  //  "whatsapp" opens WhatsApp with the order written out (needs whatsapp)
  //  "link"     sends people to bookingUrl       "embed" shows bookingUrl inside the page
  // If a mode's setting is missing, the site falls back to "dm".
  bookingMode: "dm",
  instagram: "dilly.dally.bakery",
  whatsapp: "",        // international, digits only, e.g. "447700900123"
  phone: "",
  email: "",
  formEndpoint: "",    // e.g. "https://formspree.io/f/xxxxxxx"
  bookingUrl: "",
  googleForm: { id: "", order: "", total: "", date: "", name: "", mobile: "", notes: "" },

  delivery: false,     // true = offer delivery as well as collection
  noticeDays: 3,       // working days' notice
  collectionDays: [],  // [] = any day. 0 Sunday ... 6 Saturday, e.g. [5, 6] = Friday and Saturday

  // England bank holidays, which don't count as working days. Add each new year's.
  bankHolidays: ["2026-12-25","2026-12-28","2027-01-01","2027-03-26","2027-03-29","2027-05-03","2027-05-31","2027-08-30","2027-12-27","2027-12-28"]
};
