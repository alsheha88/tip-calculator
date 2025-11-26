let billInput = document.getElementById('bill');
let people = document.getElementById('people');
const tipButton = document.querySelectorAll('.percentage')
const tipAmount = document.querySelector('.tip-display')
const tipTotal = document.querySelector('.total-display')
const resetBtn = document.querySelector('.reset')
const errorMessage = document.querySelector('.error-message')
const customInput = document.getElementById('custom')
let bill = 0;
let numberOfPeople = 0;


billInput.addEventListener('input', (e) => {
    
    bill = e.target.value

    if (bill === ''){
        
        resetBtn.style.backgroundColor = '#065f65'
    } else {
        resetBtn.style.backgroundColor = '#26c1ad'
    }
    
})

people.addEventListener('input', (e) => {
    
    numberOfPeople = e.target.value
    const peopleInt = parseInt(numberOfPeople)
    if (peopleInt === 0) {
        people.classList.add('input-error')
        errorMessage.style.right = '-55px'

    } else {
        people.classList.remove('input-error')
        errorMessage.style.right = '-5500px'
    }
    
})

resetBtn.addEventListener('click', () => {

    tipAmount.innerHTML = '$0.00'
    tipTotal.innerHTML = '$0.00'
    people.value = ''
    billInput.value = ''
    customInput.value = ''
    bill = 0;
    numberOfPeople = 0;
})

tipButton.forEach(tip => {
    tip.addEventListener('click', (e) => {
        const tipPrcnt = parseInt(e.target.textContent)  / 100
        const tipAmountPerson = (bill * tipPrcnt) / numberOfPeople;
        const totalTip = (bill / numberOfPeople) + tipAmountPerson;
        const tipRounding = tipAmountPerson.toFixed(2)
        const totalRounding = totalTip.toFixed(2)

        if (numberOfPeople > 0) {
            tipAmount.innerHTML = `$${tipRounding}`;
            tipTotal.innerHTML = `$${totalRounding}`; 
        } else {
            tipAmount.innerHTML = '$0.00'
            tipTotal.innerHTML = '$0.00'

        }
           
    })
});

customInput.addEventListener('input', (e) => {
    const customTip = parseInt(e.target.value) / 100;

    const customAmountPerson = (bill * customTip) / numberOfPeople;
    const customTotal = (bill / numberOfPeople) + customAmountPerson;
    const customRounding = customAmountPerson.toFixed(2)
    const customTotalRounding = customTotal.toFixed(2)

    tipAmount.innerHTML = `$${customRounding}`;
    tipTotal.innerHTML = `$${customTotalRounding}`;  



})