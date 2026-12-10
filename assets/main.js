document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const tip = form.querySelector(".form-tip");
      if (tip) {
        tip.textContent = "（占位）感谢提交，当前为演示页面。";
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const episodeCards = document.querySelectorAll(".episode-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      episodeCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  const watchModal = document.getElementById("watch-modal");
  const watchModalImg = document.getElementById("watch-modal-img");
  const watchModalText = document.getElementById("watch-modal-text");
  const modalClose = document.querySelector(".modal-close");

  const closeWatchModal = () => {
    if (watchModal) watchModal.hidden = true;
  };

  const watchButtons = document.querySelectorAll(".episode-card .btn-watch");
  watchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".episode-card");
      if (!card || !watchModal) return;

      const img = card.dataset.popImg;
      const text = card.dataset.popText;

      if (watchModalImg && img) {
        watchModalImg.src = img;
        watchModalImg.alt = card.querySelector("h2")
          ? card.querySelector("h2").textContent.trim()
          : "蜡笔小新";
      }
      if (watchModalText && text) {
        watchModalText.textContent = text;
      }

      watchModal.hidden = false;
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeWatchModal);
  }

  if (watchModal) {
    watchModal.addEventListener("click", (event) => {
      if (event.target === watchModal) closeWatchModal();
    });
  }

  const favButtons = document.querySelectorAll(".episode-card .btn-fav");
  favButtons.forEach((btn) => {
    const card = btn.closest(".episode-card");
    const title = card ? card.querySelector("h2").textContent.trim() : "";
    const storageKey = "episode-fav:" + title;

    const applyFavState = (isFav) => {
      btn.classList.toggle("faved", isFav);
      btn.textContent = isFav ? "已收藏" : "收藏";
    };

    applyFavState(localStorage.getItem(storageKey) === "1");

    btn.addEventListener("click", () => {
      const isFav = localStorage.getItem(storageKey) !== "1";
      if (isFav) {
        localStorage.setItem(storageKey, "1");
      } else {
        localStorage.removeItem(storageKey);
      }
      applyFavState(isFav);
    });
  });
});

var videoCover = document.getElementById("videoCover");
var playBtn = document.getElementById("playBtn");
var introVideo = document.getElementById("introVideo");
if (playBtn && videoCover && introVideo) {
  playBtn.addEventListener("click", function () {
    videoCover.style.display = "none";
    introVideo.style.display = "block";
    introVideo.play();
  });
}

var videoCover = document.getElementById("videoCover");
var coverImg = document.querySelector(".cover-img");
var introVideo = document.getElementById("introVideo");
if (coverImg && videoCover && introVideo) {
  coverImg.addEventListener("click", function () {
    videoCover.style.display = "none";
    introVideo.style.display = "block";
    introVideo.play();
  });
}

var petBox = document.getElementById("petBox");
var petTip = document.getElementById("petTip");
if(petBox && petTip){
    petBox.addEventListener("click", function(){
        if(petTip.style.display === "block"){
            petTip.style.display = "none";
        }else{
            petTip.style.display = "block";
        }
    });
}

var videoCover = document.getElementById("videoCover");
var introVideo = document.getElementById("introVideo");
if (introVideo && videoCover) {
    introVideo.addEventListener("ended", function () {
        introVideo.style.display = "none";
        videoCover.style.display = "block";
    });
}

var submitBtn = document.querySelector(".submit-btn");
var modal = document.getElementById("msgModal");
var closeBtn = document.querySelector(".close-btn");

if (submitBtn && modal) {
    submitBtn.addEventListener("click", function(e){
        e.preventDefault();
        modal.style.display = "flex";
    });
}
if (closeBtn && modal) {
    closeBtn.addEventListener("click", function(){
        modal.style.display = "none";
    });
}
if (modal) {
    modal.addEventListener("click", function(e){
        if(e.target === modal){
            modal.style.display = "none";
        }
    });
}

function revealOnScroll(){
  var cards = document.querySelectorAll(".reveal-card");
  var windowHeight = window.innerHeight;
  for(var i = 0; i < cards.length; i++){
    var cardTop = cards[i].getBoundingClientRect().top;
    if(cardTop < windowHeight - 120){
      cards[i].classList.add("show");
    }
  }
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

var cookieLayer = document.getElementById("cookieLayer");
if(cookieLayer){
  var cookieEmoji = ["🍪", "⭐", "🌼"];
  function createCookie(){
    var cookie = document.createElement("span");
    cookie.className = "cookie";
    cookie.style.left = Math.random() * 100 + "vw";
    cookie.style.animationDuration = 6 + Math.random() * 5 + "s";
    cookie.style.animationDelay = Math.random() * 2 + "s";
    cookie.style.width = 16 + Math.random() * 12 + "px";
    cookie.style.height = cookie.style.width;
    cookieLayer.appendChild(cookie);

    setTimeout(function(){
      cookie.remove();
    }, 12000);
  }
  setInterval(createCookie, 1800);
}

var charModal = document.getElementById("charModal");
var charModalName = document.getElementById("modalName");
var charModalDesc = document.getElementById("modalDesc");
var charModalLine = document.getElementById("modalLine");
var charCloseBtn = document.querySelector("#charModal .close-btn");
var charCards = document.querySelectorAll(".character-card[data-name]");

if (charModal && charModalName && charModalDesc && charModalLine) {
  charCards.forEach(function(card){
    card.style.cursor = "pointer";
    card.onclick = function(){
      charModalName.innerText = this.dataset.name;
      charModalDesc.innerText = this.dataset.desc;
      charModalLine.innerText = this.dataset.line;
      charModal.style.display = "flex";
    };
  });

  if (charCloseBtn) {
    charCloseBtn.onclick = function(){
      charModal.style.display = "none";
    };
  }

  charModal.onclick = function(e){
    if(e.target === charModal){
      charModal.style.display = "none";
    }
  };
}
