const allEls = document.querySelectorAll(".accordion-header").forEach((El) => {
  El.addEventListener("click", () => {
    const accordionItem = El.parentElement; //console.log(accordionItem);   gets the parent element.
    const accordionContent = El.nextElementSibling;

    //get the height of transition for smooth transition
    const contentHeight =
      accordionContent.querySelector(".accordion-body").offsetHeight;
    // console.log(contentHeight);

    // check if this item is already active

    if (accordionItem.classList.contains("active")) {
      // in case if we have we are gonna close it
      accordionContent.style.maxHeight = "0px";

      // remove the class from it
      accordionItem.classList.remove("active");
      accordionContent.classList.remove("active");
    } else {
      // close any open item before opening other
      document
        .querySelectorAll(".accordion-item.active")
        .forEach((activeItem) => {
          activeItem.classList.remove("active");
          activeItem.querySelector(".accordion-content").style.maxHeight =
            "0px";
          activeItem
            .querySelector(".accordion-content")
            .classList.remove("active");
          // activeItem.querySelector('.accordion-content').classList.remove('active');
        });

      //open clicked item
      accordionContent.style.maxHeight = contentHeight + "px"; //cuz"0px"; num+string=string
      accordionItem.classList.add("active");
      accordionContent.classList.add("active");
      // console.log(accordionItem);
      // console.log(accordionContent);
    }
  });
});
// returns nodelist can loop through using forEach
