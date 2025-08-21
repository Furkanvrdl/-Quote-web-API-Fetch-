window.addEventListener("DOMContentLoaded", function () {
   document.querySelector("#fetchQuotesBtn").addEventListener("click", function () {

      // Get values from drop-downs
      const topicDropdown = document.querySelector("#topicSelection");
      const selectedTopic = topicDropdown.options[topicDropdown.selectedIndex].value;
      const countDropdown = document.querySelector("#countSelection");
      const selectedCount = countDropdown.options[countDropdown.selectedIndex].value;
   
      // Get and display quotes
      fetchQuotes(selectedTopic, selectedCount);	   
   });
});

// TODO: Modify to use Fetch API
async function fetchQuotes(topic, count){
   const endpoint = 'https://wp.zybooks.com/quotes.php';
   const queryString = `topic=${topic}&count=${count}`;
   const url = `${endpoint}?${queryString}`;

   const response = await fetch(url);
   const quoteDiv = document.querySelector("#quotes");

   if (response.ok) {
      const quotes = await response.json(); //returns an object containing the JSON data.
      if (quotes.error) {
         quoteDiv.innerHTML = `${quotes.error}`;
      } else {
         // put the info into an ordered list
         let html ="<ol>";
         for (let quoteItem of quotes) {
            html += `<li>${quoteItem.quote} - ${quoteItem.source}</li>`;
         }
         html +="</ol>";
         quoteDiv.innerHTML = html;
      }
   }else {
      quoteDiv.innerHTML = 'Quote is unavailable.';
   }



//    fetch(url)
//       .then(response => response.json())
//       .then(quotes => {
//          const quoteDiv = document.querySelector("#quotes");
//          if(quotes.error){
//             quoteDiv.innerHTML = `<p>Error: ${quotes.error}</p>`;
//          }else{
//             let html =" <ol>";
//             for(let quoteItem of quotes){
//                html += `<li>${quoteItem.quote} - <strong>${quoteItem.source}</strong></li>`;
//             }
//             html += "</ol>";
//             quoteDiv.innerHTML = html;
//          }
//       })
//       .catch(error => {
//          const quoteDiv = document.getElementById("quotes");
//          quoteDiv.textContent = `Error fetching quotes: ${error.message}`;
//          console.error("Error fetching quotes:", error);
//       });
}
