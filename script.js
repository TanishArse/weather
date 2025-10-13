const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";



const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select")
const toCurr=document.querySelector(".To select");
const msg=document.querySelector(".msg")

for(let select of dropdowns){
    for (currcode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currcode
        newOption.value=currcode;
        if(select.name ==="from"&& currcode ==="USD"){
            newOption.selected="selected";
        }else if(select.name==="to" && currcode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    })

}
const updateExchangeRate=async()=>{
    let amount=document.querySelector(".amount input");
    let amountval=amount.value;
    if(amountval===""|| amountval<1){
        amountval=1;
        amount.value="1"
    }
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    const response=await fetch(URL);
    let data= await response.json();
    
    
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]
    let finalAmount= amountval * rate;
    msg.innerText=`${amountval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`
};
const updateflag=(element)=>{
    let currcode=element.value;
    let countrycode=countryList[currcode];
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`
    let img=element.parentElement.querySelector("img");
    img.src=newsrc;
}

btn.addEventListener("click", (evt)=>{
    evt.preventDefault();
    updateExchangeRate();
});
window.addEventListener("load",()=>{
    updateExchangeRate();
});
