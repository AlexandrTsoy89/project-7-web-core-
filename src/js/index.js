import '../scss/style.scss'

import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'

console.log('It works!')

let swiper
function swiperOn() {
  swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    breakpoints: {
      768: {
        // начиная с 768px
        enabled: false // отключаем свайпер
      }
    }
  })
}

function swiperOff() {
  if (swiper) {
    swiper.destroy(true, true)
    swiper = null
  }
}
function swiperState() {
  if (window.innerWidth < 768) {
    if (!swiper) {
      swiperOn()
    }
  } else {
    swiperOff()
  }
}
swiperState()
window.addEventListener('resize', swiperState)

function showContent() {
  document
    .querySelectorAll('.content')
    .forEach((el) => (el.style.display = 'flex')) /* added */
  document.getElementById('showBtn').style.display = 'none'
  document.getElementById('hideBtn').style.display = 'inline-flex'
}

function hideContent() {
  document
    .querySelectorAll('.content')
    .forEach((el) => (el.style.display = 'none')) /* added */
  document.getElementById('showBtn').style.display = 'inline-flex'
  document.getElementById('hideBtn').style.display = 'none'
}

// Убедимся, что при загрузке контент скрыт и активна кнопка "Показать"
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('content').style.display = 'none'
  document.getElementById('showBtn').style.display = 'inline-flex'
  document.getElementById('hideBtn').style.display = 'none'
})

window.showContent = showContent;
window.hideContent = hideContent;

let swiperPrice

function priceSwiperOn() {
  swiperPrice = new Swiper('.price_m', {
    direction: 'horizontal',
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    breakpoints: {
      768: {
        enabled: false
      }
    }
  })
}

function priceSwiperOff() {
  if (swiperPrice) {
    swiperPrice.destroy(true, true)
    swiperPrice = null
  }
}

function priceSwiperState() {
  if (window.innerWidth < 768) {
    if (!swiperPrice) {
      priceSwiperOn()
    }
  } else {
    priceSwiperOff()
  }
}

priceSwiperState()
window.addEventListener('resize', priceSwiperState)


const burger = document.querySelector('.service__icon');
const sidebar = document.querySelector('.container__sidebar');

// открыть/закрыть по бургеру
burger.addEventListener("click", function(event) {
    // Остановка всплытия, чтобы клик по бургеру не считался кликом "вне"
    event.stopPropagation();

    sidebar.classList.toggle("active");
});

// закрыть по клику вне
document.addEventListener("click", function(event) {
    // если sidebar открыт
    if (sidebar.classList.contains("active")) {

        // если клик был НЕ по sidebar И НЕ по бургеру
        if (
            !sidebar.contains(event.target) &&
            !burger.contains(event.target)
        ) {
            sidebar.classList.remove("active");
        }
    }
});
