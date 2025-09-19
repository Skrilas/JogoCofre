let casas = Math.floor(Math.random() * (8 - 3) + 3) //casas de 3-7
let qtdCondicoes = Math.floor(Math.random() * 4) //Entre 0 a 3 condições

let quaisCondicoes
let op

let possPorCasa = 10
let nCasasFixas = 0

let podeRepetir = true

let antRepeat = [false, false, false]
let casaFixa = [0, 0]


let texto = `Quantas possíbilidades de senha um cofre com ${casas} casas númericas terá`

while (qtdCondicoes != 0) {
    op = Math.floor(Math.random() * 3)

    switch (op) {
        case 0://Par ou Ímpar
            if (!antRepeat[0] && !antRepeat[2]) {
                quaisCondicoes = Math.floor(Math.random() * 2)
                possPorCasa = 5
                if (quaisCondicoes == 0) {
                    texto = texto + `<br>Apenas números ímpares`
                } else {
                    texto = texto + `<br>Apenas números pares`
                }
                antRepeat[0] = true
                break
            }
        case 1://Casas fixas
            if (!antRepeat[1]) {
                quaisCondicoes = Math.floor(Math.random() * 2)
                let x = Math.floor(Math.random() * 10)
                if (quaisCondicoes == 0) {
                    nCasasFixas = 1

                    casaFixa[0] = Math.floor(Math.random() * ((casas + 1) - 3) + 3)

                    texto = texto + `<br>A casa n°${casaFixa[0]} será obrigatoriamente ${x}`
                } else {
                    nCasasFixas = 2

                    casaFixa[0] = Math.floor(Math.random() * (casas - 3 + 1)) + 3
                    casaFixa[1] = Math.floor(Math.random() * (casas - 3 + 1)) + 3
                    if (casaFixa[0] == casaFixa[1]) {
                        if (casaFixa[0] == casas) {
                            casaFixa[1]--
                        } else {
                            casaFixa[1]++
                        }
                    }

                    texto = texto + `<br>As casas n°${casaFixa[0]} e n°${casaFixa[1]} serão obrigatoriamente ${x}`
                }
                antRepeat[1] = true
                break
            }
        case 2:
            if (!antRepeat[2] && !antRepeat[0]) {
                podeRepetir = false
                texto = texto + `<br>Os números não podem ser repetidos nas casas ainda não preenchidas`
                antRepeat[2] = true
                break
            }
        case 3:
            break
    }
    qtdCondicoes--
}

let resposta = 1;
if (podeRepetir) {
    switch (nCasasFixas) {
        case 0:
            resposta = Math.pow(possPorCasa, casas)
            break
        case 1:
        case 2:
            resposta = Math.pow(possPorCasa, (casas - nCasasFixas))
            break
    }
} else {
    switch (nCasasFixas) {
        case 0:
            for (let i = 0; i < casas; i++) {
                resposta *= (possPorCasa - i)
            }
            break
        case 1:
        case 2:
            for (let i = 0; i < (casas - nCasasFixas); i++) {
                resposta *= (possPorCasa - 1 - i)
            }
    }
}


let paragrafo = document.getElementById('parag')
paragrafo.innerHTML = texto

let questionario = document.getElementById('quest')

let butao = document.querySelector('button')
butao.addEventListener('click', function () {
    if (questionario.value == resposta) {
        let img = document.querySelector('img')
        img.src = "img/cofres-aberto.png"
        alert('Parabéns, você acertou!!!')
    } else {
        alert(`Esse não é o numero correto`)
    }
})
