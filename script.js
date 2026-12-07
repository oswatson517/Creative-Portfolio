
// navigation buttons
const buttons = document.querySelectorAll("nav button");

// portfolio pages
const pages = document.querySelectorAll(".page");

// navigation button
buttons.forEach(button => {

  button.addEventListener("click", () => {

    const targetPage = button.dataset.page;

    buttons.forEach(btn => {
      btn.classList.remove("active");
      btn.removeAttribute("aria-current");
    });

   
    button.classList.add("active");
    button.setAttribute("aria-current", "page");

  
    pages.forEach(page => {

      if (page.id === targetPage) {
        page.classList.add("active");
      } else {
        page.classList.remove("active");
      }

    });

    
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});
