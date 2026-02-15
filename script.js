let searchInputEl = document.getElementById("searchInput");
let searchResults = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");


function createAndAppendSearchResult(result) {
    let {title, link, description} = result;
     //div element
     let resultItemEl = document.createElement("div");
     resultItemEl.classList.add("result-item");
     searchResults.appendChild(resultItemEl);
     console.log(resultItemEl);

    //a element
    let titleEl = document.createElement("a");
    title.href = link;
    titleEl.target = "_blank";
    titleEl.textContent = title;
    titleEl.classList.add("result-title");
    resultItemEl.appendChild(titleEl);

    //br element
    let titleBreakEl = document.createElement("br");
    resultItemEl.appendChild(titleBreakEl);

    //anchor element
    let urlEl = document.createElement("a");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    urlEl.classList.add("result-url");
    resultItemEl.appendChild(urlEl);

    //br element
    let lineBreakEl = document.createElement("br");
    resultItemEl.appendChild(lineBreakEl);

    //paragraph element
    let descriptionEl = document.createElement("p");
    descriptionEl.textContent = description;
    descriptionEl.classList.add("link-description");
    resultItemEl.appendChild(descriptionEl);
}

function displayResults(searchResults) {
    spinnerEl.classList.toggle("d-none");
    for (let results of searchResults) {
        createAndAppendSearchResult(results);
    }
    console.log(searchResults);
}

function searchWikipedia(event) {
    if(event.key === "Enter") {
        spinnerEl.classList.toggle("d-none");
        searchResults.textContent = "";
        let searchInput = searchInputEl.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;
            let options = {
        method: "GET"
        };
        fetch(url, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            // console.log(jsonData);
            let {search_results} = jsonData;
            displayResults(search_results);
    })
    }
}



searchInputEl.addEventListener("keydown", searchWikipedia);