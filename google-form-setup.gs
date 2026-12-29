/**
 * Makes the Google Form that receives website orders. Run setUp once, signed in
 * to the bakery's Google account, then follow the README.
 */
function setUp() {
  const form = FormApp.create("Dilly Dally Bakery website orders");
  const sheet = SpreadsheetApp.create("Dilly Dally Bakery orders");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  form.setPublished(true); // new forms made by a script start unpublished

  // Every question is optional: the website does the checking
  const items = {
    order: form.addParagraphTextItem().setTitle("Order"),
    total: form.addTextItem().setTitle("Total"),
    date: form.addTextItem().setTitle("Collection date"),
    name: form.addTextItem().setTitle("Name"),
    mobile: form.addTextItem().setTitle("Mobile"),
    notes: form.addParagraphTextItem().setTitle("Allergies or notes")
  };

  // A pre-filled link shows the ID Google gave each question
  const response = form.createResponse();
  Object.keys(items).forEach(function (k) { response.withItemResponse(items[k].createResponse("find-" + k)); });
  const url = response.toPrefilledUrl();
  const formId = url.match(/\/d\/e\/([^\/]+)\//)[1];
  const parts = ['id: "' + formId + '"'];
  Object.keys(items).forEach(function (k) {
    parts.push(k + ': "' + url.match(new RegExp("(entry\\.\\d+)=find-" + k + "(&|$)"))[1] + '"');
  });

  ScriptApp.newTrigger("emailOrder").forForm(form).onFormSubmit().create();

  Logger.log('Paste these two lines into js/config.js, over the ones already there:\n\n' +
    '  bookingMode: "google",\n  googleForm: { ' + parts.join(", ") + ' },\n');
  Logger.log("Form: " + form.getPublishedUrl());
  Logger.log("Orders spreadsheet: " + sheet.getUrl());
}

/** Emails each new order to the account that ran setUp. */
function emailOrder(e) {
  const lines = e.response.getItemResponses().map(function (r) { return r.getItem().getTitle() + ":\n" + r.getResponse(); });
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "New website order", lines.join("\n\n"));
}
