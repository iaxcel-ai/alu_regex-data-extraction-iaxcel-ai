const fs = require('fs');
const {
  emailregex,
  urlregex,
  phoneregex,
  cardregex,
} = require("./patterns");

const {
  issafe,
  maskcard,
} = require("./validator");

const text = fs.readFileSync("data/sample_input.txt", "utf-8");

function extract(regex) {
  return text.match(regex) || [];
}

const emails = extract(emailregex)
  .filter(issafe)
  ;

  const urls = extract(urlregex).filter(issafe);
  const phones = extract(phoneregex);
  const cards = extract(cardregex).map(maskcard);

const output = {
  emails,
  urls,
  phones,
  cards,
};

console.log(output);

fs.writeFileSync(
  "data/sample_output.json",
  JSON.stringify(output, null, 2)
);