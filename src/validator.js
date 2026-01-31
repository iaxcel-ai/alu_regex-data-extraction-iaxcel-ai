// remove dangerous patterns
function issafe(text) {
  return !text.includes("<script>");
}

// censor sensitive information
function maskcard(card) {
  return "**** **** **** " + card.slice(-4);
}

module.exports = {
  issafe,
  maskcard,
};