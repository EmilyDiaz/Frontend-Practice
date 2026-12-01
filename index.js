const textarea=document.getElementById('textareawithcharacount')
let countStrng=document.getElementById('count')
let errormessage=document.getElementById('errormessage')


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


