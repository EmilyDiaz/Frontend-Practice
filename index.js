const textarea=document.getElementById('textareawithcharacount')
let countStrng=document.getElementById('count')
let errormessage=document.getElementById('errormessage')
let viewEnterPass=document.getElementById('viewEnterPass')
let viewConfirmPass=document.getElementById('viewConfirmPass')
let enterPassInpt=document.getElementById('enterpass')
let confirmPassInpt=document.getElementById('confirmpass')
let confirmEyeIcon=document.getElementById('confirmEyeIcon')
let enterEyeIcon=document.getElementById('enterEyeIcon')
let calendarlist=document.getElementById('calendarlist')
let calendarbttn=document.getElementById('calendarbttn')
let hidecalendar=document.querySelector('.hidecalendar')
let showcalendar=document.querySelector('.showcalendar')

calendarbttn.addEventListener("click",()=>{
    if(calendarlist.classList.value==="hidecalendar"){
    calendarlist.classList.replace("hidecalendar","showcalendar")
    }else{
        calendarlist.classList.replace("showcalendar","hidecalendar")
    }
})


viewEnterPass.addEventListener("click",()=>{
    let currentIcon=enterEyeIcon.getAttribute("src")
    if(currentIcon==="eye-solid.svg"){
        enterEyeIcon.setAttribute("src","eye-slash-solid-full.svg")
        enterPassInpt.setAttribute("type","text")
    }else{
        enterEyeIcon.setAttribute("src","eye-solid.svg")
        enterPassInpt.setAttribute("type","password")
    }

})

viewConfirmPass.addEventListener("click",()=>{
    let currentIcon=confirmEyeIcon.getAttribute("src")
    if(currentIcon==="eye-solid.svg"){
        confirmEyeIcon.setAttribute("src","eye-slash-solid-full.svg")
        confirmPassInpt.setAttribute("type","text")
    }else{
        confirmEyeIcon.setAttribute("src","eye-solid.svg")
        confirmPassInpt.setAttribute("type","password")
    }

})

textarea.addEventListener("input",()=>{
const count=textarea.value.length;
countStrng.textContent=count;
if(count>250){
    countStrng.style.color="red"
    textarea.style.border="2px solid red"
    errormessage.style.display="block"
}else{
    countStrng.style.color="black"
    textarea.style.border="1px solid black"
    errormessage.style.display="none"
}
})


