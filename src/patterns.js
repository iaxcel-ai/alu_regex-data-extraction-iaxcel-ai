// email pattern
const emailregex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;

// url pattern
const urlregex = /\bhttps?:\/\/[^\s]+/g;

// phone number pattern
const phoneregex = /\(\+250\)\s\d{3}-\d{3}-\d{3}\b/g;

// credit card pattern
const cardregex = /\b\d{4}[- ]\d{4}[- ]\d{4}[- ]\d{4}\b/g;

module.exports = {
  emailregex,
  urlregex,
  phoneregex,
  cardregex,
};
