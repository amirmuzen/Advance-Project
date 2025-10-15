let isModalOpen = false;
let contrastToggle = false;
const scaleFactor = 1/20;

function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x = event.clientX *scaleFactor;
  const y = event.clientY *scaleFactor

  for (let i = 0; i < shapes.length; ++i) {
    const isOdd = i %2 !== 0;
    const boolint = isOdd ? -1 : 1;
    shapes[i].style.transform = `translate(${x* boolint}px, ${y* boolint}px)`;
  }
}

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += "dark-theme";
  } else {
    document.body.classList.remove("dark-theme");
  }
}

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");
  loading.classList += " modal__overlay--visible";
  emailjs
    .sendForm(
      "service_ox6urvh",
      "template_vgajkhn",
      event.target,
      "sQPQrOgPeEiV1KdXG"
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly on amirmuzen@yahoo.com"
      );
    });

  setTimeout(() => {
    console.log("it worked 1");
  });
}

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += "modal--open";
}
