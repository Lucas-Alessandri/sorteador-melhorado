function generateNumber(){
    const min = document.querySelector('.between').value
    const max = document.querySelector('.and').value
    let p = document.querySelector('.text-number-generated')

    const numberGenerated = Math.floor(Math.random() * (max - min))

    p.innerHTML = `O número sorteado é: ${numberGenerated}`
    
}