//# aplicação rapida
//# aplicação via site da empresa

const linkedinValidURL = [
    "https://www.linkedin.com/jobs/collections",
    "https://www.linkedin.com/jobs/search"
]

// label="Enviar candidatura"
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Verifica se a página terminou de carregar e se tem uma URL válida
  if (
    changeInfo.status === 'complete' && 
    tab.url && 
    // !tab.url.startsWith('chrome://') &&
    tab.url.startsWith('https://www.linkedin.com/jobs')
    ) {
    chrome.storage.local.get(['isCapturing'], (res) => {
      if (res.isCapturing) {
        // Executa o script de captura na aba atual
        chrome.scripting.executeScript({
          target: { tabId: tabId },

          func: captureHTML
        });
      }
    });
  }
});

// Esta função é injetada na página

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

    if(progressBar.value == 100) {
      primaryButton.addEventListener("click", () => {
        console.log({
          jobTitle,
          companyName,
          companyPage,
          jobDescription
        }, "aplicacao");
      });
    } else {
      primaryButton.addEventListener("click", () => {
        const applicationForm = document.documentElement.querySelector("[data-test-modal-container] [role='region'] form");
        if(applicationForm){
          const formData = new FormData(applicationForm);
          const formObject = Object.fromEntries(formData.entries());
          console.log(formObject, formData); 
        }
        handleWithLinkedinButtonClick();
      })
    }
  }
  
  const applicationButton = document.documentElement.querySelector(".application-outlet #jobs-apply-button-id");
  applicationButton.addEventListener("click", handleWithLinkedinButtonClick);

  console.log(jobTitle, "title")
  console.log(companyName, "name")
  console.log(companyPage, "page")
  console.log(jobDescription, "description")
  console.log(applicationButton, "button")
}