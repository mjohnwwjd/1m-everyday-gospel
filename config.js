// ===== Everyday Gospel sign-up settings =====
// Set REGISTRATION_FULL to true once 50 people have signed up.
// The form is then replaced with a "Registration is full" message.
window.EG_CONFIG = {
  REGISTRATION_FULL: false,
  CAPACITY: 50,
  // FormSubmit.co emails each sign-up to DELIVERY_EMAIL (Mike) and CCs CC_EMAIL (info@).
  // The first submission to a new address sends a one-time activation email to that inbox.
  DELIVERY_EMAIL: "mjohnwwjd@gmail.com",
  // FormSubmit random string for this form (hides the email in the page source).
  FORM_ID: "c4a63cc8ee8c0aaf5fa68ed0956eef57",
  CC_EMAIL: "info@1mproject.org",
  CONTACT_PAGE: "https://1mproject.org/contact/",
  // Invite media: poster always shows. Set INVITE_VIDEO to a site-relative
  // path (e.g. "assets/invite.mp4") once the signup-only VO cut is ready.
  // Leave empty so the rejected draft video (which says "comment I'm in") is not used.
  INVITE_VIDEO: "",
  INVITE_POSTER: "assets/invite-poster.jpg"
};
