let vitorias = 50
let derrotas = 10
let saldo = saldoRankeada(vitorias, derrotas)
let nivel = nivelPlayer(vitorias, derrotas)

function saldoRankeada(vitorias, derrotas){
    let saldoPlayer = vitorias - derrotas
    return saldoPlayer
}

function nivelPlayer(vitorias, derrotas){
    let saldo = saldoRankeada(vitorias, derrotas)
    let nivel = ""
    if(saldo <= 10){
        nivel = "Ferro"
    } else if(saldo > 10 && saldo <= 20){
        nivel = "Bronze"
    } else if(saldo > 20 && saldo <= 50){
        nivel = "Prata"
    } else if(saldo > 50 && saldo <= 80){
        nivel = "Ouro"
    } else if(saldo > 80 && saldo <= 90){
        nivel = "Diamante"
    } else if(saldo > 90 && saldo <= 100){
        nivel = "Lendário"
    } else {
        nivel = "Imortal"
    }
    return nivel
}

console.log(`O heroi tem saldo de ${saldo} esta no nivel de ${nivel}`)