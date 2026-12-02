// ===== Everyday Gospel sign-up settings =====
// Set REGISTRATION_FULL to true once 50 people have signed up.
// The form is then replaced with a "Registration is full" message.
window.EG_CONFIG = {
  REGISTRATION_FULL: false,
  CAPACITY: 50,
  // FormSubmit.co emails each sign-up to DELIVERY_EMAIL and CCs CC_EMAIL.
  // The first submission sends a one-time activation email to EACH address.
  DELIVERY_EMAIL: "info@1mproject.org",
  CC_EMAIL: "mjohnwwjd@gmail.com",
  CONTACT_PAGE: "https://1mproject.org/contact/",
  // Invite media: poster always shows. Set INVITE_VIDEO to a site-relative
  // path (e.g. "assets/invite.mp4") once the signup-only VO cut is ready.
  // Leave empty so the rejected draft video (which says "comment I'm in") is not used.
  INVITE_VIDEO: "",
  INVITE_POSTER: "assets/invite-poster.jpg"
};
