let searchInputElement = document.getElementById("searchInput");
let searchResultsElement = document.getElementById("searchResults");
let spinnerElement = document.getElementById("spinner");

function createAndAppendSearchResults(result){
    let {title, link, description} = result;

    //creating div container result-item
    
    let resultElement = document.createElement("div");
    resultElement.classList.add("result-item");

    searchResultsElement.appendChild(resultElement);

    //creating anchor title element
    
    let resultTitleElement = document.createElement("a");
    resultTitleElement.classList.add("result-title");
    resultTitleElement.textContent = title;
    resultTitleElement.href = link;
    resultTitleElement.target = "_blank";

    resultElement.appendChild(resultTitleElement);

    //creating br element
    let titleBrElement = document.createElement("br");
    resultElement.appendChild(titleBrElement);
    
    //creating url element 
    let urlElement = document.createElement("a");
    urlElement.classList.add("result-url");
    urlElement.textContent = link;
    urlElement.href = link;
    urlElement.target = "_blank";

    resultElement.appendChild(urlElement);


    //creating br element
    let urlBrElement = document.createElement("br");
    resultElement.appendChild(urlBrElement);

    //creating description element
    let descriptionElement = document.createElement("p");
    descriptionElement.classList.add("link-description");
    descriptionElement.textContent = description;
    
    resultElement.appendChild(descriptionElement);
}

function displyaResults(searchResults){
    spinnerElement.classList.toggle("d-none");
    for(let result of searchResults){
        createAndAppendSearchResults(result);
    }
}

function searchWikipedia(event) {
  if (event.key === "Enter") {
    searchResultsElement.textContent = "";
    spinnerElement.classList.toggle("d-none");
    let searchInput = searchInputElement.value;
    // console.log(searchInput);
    let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;
    let options = {
      method: "GET",
    };

    fetch(url, options)
      .then(function (response) {
        return response.json();
      })
      .then(function (jsonData) {
        // console.log(jsonData);
        let {search_results} = jsonData;
        displyaResults(search_results);
      });
  }
}

searchInputElement.addEventListener("keydown", searchWikipedia);
