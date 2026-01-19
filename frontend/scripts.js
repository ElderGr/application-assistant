chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (
    changeInfo.status === 'complete' && 
    tab.url && 
    tab.url.startsWith('https://www.linkedin.com/jobs')
    ) {
    chrome.storage.local.get(['isCapturing'], (res) => {
      if (res.isCapturing) {
        chrome.scripting.executeScript({
          target: { tabId: tabId },
          func: captureHTML
        });
      }
    });
  }
});

function captureHTML() {
  const jobTitle = document.documentElement.querySelector(".application-outlet .jobs-search__job-details--wrapper h1").textContent.trim();
  const companyName = document.documentElement.querySelector(".application-outlet .job-details-jobs-unified-top-card__company-name").textContent.trim();
  const companyPage = document.documentElement.querySelector(".application-outlet .job-details-jobs-unified-top-card__company-name a").href;
  const jobDescription = document.documentElement.querySelector(".application-outlet .jobs-description__container").textContent.trim();
  const state = {}
  
  function handleWithLinkedinButtonClick(){
    const applicationModal = document.documentElement.querySelectorAll("[data-test-modal-container]");
    const progressBar = document.documentElement.querySelector("[data-test-modal-container] progress");
    const primaryButton = document.documentElement.querySelector("[data-test-modal-container] .artdeco-button--primary");
    if(!progressBar){
      primaryButton.addEventListener("click", () => {
        fetch('http://localhost:3000/job-application', {
            method: "POST",
            body: JSON.stringify({
              link: companyPage,
              positionTitle: jobTitle,
              description: jobDescription,
              companyName: companyName
            }),
            headers: {
              'Content-Type': 'application/json',
            },
        }).then(response => response.json()).then(data => console.log(data))
        .catch(error => console.error(error))
        .finally(() => console.log("finally"));
      });
    } else if(progressBar.value == 100) {
      primaryButton.addEventListener("click", () => {
        fetch('http://localhost:3000/job-application', {
            method: "POST",
            body: JSON.stringify({
              link: companyPage,
              positionTitle: jobTitle,
              description: jobDescription,
              companyName: companyName
            }),
            headers: {
              'Content-Type': 'application/json',
            },
        }).then(response => response.json()).then(data => console.log(data))
        .catch(error => console.error(error))
        .finally(() => console.log("finally"));
      });
    } else {
      primaryButton.addEventListener("click", () => {
        handleWithLinkedinButtonClick();
      })
    }
  }
  
  const applicationButton = document.documentElement.querySelector(".application-outlet #jobs-apply-button-id");
  applicationButton.addEventListener("click", handleWithLinkedinButtonClick);

  console.log(jobTitle, "title")
  console.log(companyName, "name")
  console.log(companyPage, "page")
  console.log(applicationButton, "button")
}