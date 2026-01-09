window.addEventListener("load", () => {
  const loading = document.getElementById("loading");

  setTimeout(() => {
    loading.style.opacity = "0";

    setTimeout(() => {
      loading.style.display = "none";
    }, 500); // ← フェード時間
  }, 1000); // ← ローディング表示時間
});




//　カルーセル機能　//
const carousels = document.querySelectorAll('.carousel');

carousels.forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const items = carousel.querySelectorAll('.carousel-item');
  const prev = carousel.querySelector('.prev');
  const next = carousel.querySelector('.next');

  let index = 3; 
  let itemWidth = 0; //　1枚分の横幅//
  let auto; // 自動スライド用のタイマー　//

  function updateItemWidth() {
    itemWidth = items[0].getBoundingClientRect().width + 30;
  }

  function setPosition() {
    track.style.transform = `translateX(${-(index * itemWidth)}px)`;
  }

  function updateActive() {
    items.forEach(i => i.classList.remove('active'));

    let center = index + 1;
    if (center >= items.length) center = 1;
    if (center <= 0) center = items.length - 2;

    items[center].classList.add('active');
  }

  function moveNext() {
    index++;
    track.style.transition = "transform 1s ease";
    setPosition();
    updateActive();

    if (index >= items.length - 3) {
      setTimeout(() => {
        track.style.transition = "none";
        index = 3;
        setPosition();
        updateActive();
      }, 1000);
    }
  }

  function movePrev() {
    index--;
    track.style.transition = "transform 1s ease";
    setPosition();
    updateActive();

    if (index <= 2) {
      setTimeout(() => {
        track.style.transition = "none";
        index = items.length - 6;
        setPosition();
        updateActive();
      }, 1000);
    }
  }

  // 初期化
  updateItemWidth();
  track.style.transition = "none";
  setPosition();
  updateActive();

  requestAnimationFrame(() => {
    track.style.transition = "transform 1s ease";
  });

  auto = setInterval(moveNext, 2500);

  next?.addEventListener('click', () => {
    clearInterval(auto);
    moveNext();
    auto = setInterval(moveNext, 2500);
  });

  prev?.addEventListener('click', () => {
    clearInterval(auto);
    movePrev();
    auto = setInterval(moveNext, 2500);
  });

  //　画面サイズ変更対応　//
  window.addEventListener('resize', () => {
    const old = itemWidth;
    updateItemWidth();
    if (old !== itemWidth) {
      track.style.transition = "none";
      setPosition();
      requestAnimationFrame(() => {
        track.style.transition = "transform 1s ease";
      });
    }
  });
});

