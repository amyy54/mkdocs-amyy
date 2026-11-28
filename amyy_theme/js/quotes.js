const quotes = JSON.parse(document.getElementById("config_quotes").textContent)

let selectedQuote = "";

function changeQuote() {
  let proposedQuote = "";
  do {
    // Because random.choice() is for suckers.
    proposedQuote = quotes[Math.floor(Math.random() * quotes.length)];
  } while (selectedQuote == proposedQuote);
  selectedQuote = proposedQuote;

  document.getElementById("quote-subtitle").innerText = `"${selectedQuote}"`;
}

document.addEventListener("DOMContentLoaded", () => {
  changeQuote();
  document
    .getElementById("quote-subtitle")
    .addEventListener("click", changeQuote);
});
