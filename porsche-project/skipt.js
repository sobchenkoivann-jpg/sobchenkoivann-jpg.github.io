const burgerIcons = document.querySelector('#burger-icons')
const burger = document.querySelector('#burger')
const close = document.querySelector('#close')
const mobileList = document.querySelector('.mobile-list')
burgerIcons.addEventListener('click', function(){
    burger.classList.toggle('hide')
    close.classList.toggle('hide')
    mobileList.classList.toggle('show-mobile')
})