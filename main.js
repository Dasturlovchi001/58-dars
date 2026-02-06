const icon = document.querySelector('.icon')
const lo = document.querySelector('.lo')
const link2 = document.querySelector('.link2')
const lm = document.querySelector('.lm')
const icon2 = document.querySelector('.icon2')
const icon3 = document.querySelector('.icon3')

icon.addEventListener('click', () => {
    icon.classList.add('rob')
    icon3.classList.add('tor')
    lm.classList.add('link')
    link2.classList.add('ol')
    if(icon.classList.contains('icon fa-solid fa-magnifying-glass')){
        icon.className = "icon3 fa-solid fa-xmark"
    } else{
        icon.className = "icon fa-solid fa-magnifying-glass"
    }
})
icon3.addEventListener('click', () => {
    icon.classList.remove('rob')
    icon3.classList.remove('tor')
    lm.classList.remove('link')
    link2.classList.remove('ol')
    if(icon.classList.contains('icon3 fa-solid fa-xmark')){
        icon.className = "icon fa-solid fa-magnifying-glass"
    } else{
        icon.className = "icon3 fa-solid fa-xmark"
    }
})