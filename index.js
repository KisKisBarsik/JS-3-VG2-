// Oppgave #1

document.getElementById("submit0").addEventListener("click", function () {

    let minTekst0 = document.getElementById("input0").value

    // Gjør tekst til array og toLowerCase
    minTekst0 = minTekst0.toLowerCase().split(" ")

    for (let i = 0; i < minTekst0.length; i++) {

        // Ta et bokstav fra teksten, gjør den til stor og etter på kombinere tekst med bokstav
        minTekst0[i] = minTekst0[i][0].toUpperCase() + minTekst0[i].slice(1);

    }

    // Under den kommentar kan du finne en annet måte å gjøre den funksjon

    // minTekst = minTekst.toLowerCase().split(" ").map(data => data.chartAt(0).toUpperCase() + data.slice(1)).join(" ")

    // Gjør array til tekst
    console.log(minTekst0.join(" "));

})



// Oppgave #2

document.getElementById("submit1").addEventListener("click", function () {

    let minTekst1 = document.getElementById("input1").value

    // Deler hele teksten for ordene
    let deleOrd = minTekst1.split(" ");

    // Teller antall ordene
    let antallOrd = deleOrd.length;

    console.log(antallOrd);

})



// Oppgave #3

document.getElementById("submit2").addEventListener("click", function () {

    let minTekst2 = document.getElementById("input2").value

    let byteBokstav = minTekst2.replace("a", "@").replace("A", "@");

    console.log(byteBokstav);

})



// Oppgave #4

document.getElementById("submit3").addEventListener("click", function () {

    let minTekst3 = document.getElementById("input3").value

    let reverseTekst = minTekst3.split("").reverse().join("")

    console.log(reverseTekst);

})





// Oppgave #5

document.getElementById("submit4").addEventListener("click", function () {

    let minTekst4 = document.getElementById("input4").value

    let ignoreringAvMellomromer = minTekst4.replaceAll(" ", "").toLowerCase()

    let reversetTekst = ignoreringAvMellomromer.split('').reverse().join('')

    if (ignoreringAvMellomromer == reversetTekst) {

        console.log(true);

    } else {

        console.log(false);

    }

})





// Oppgave #6

document.getElementById("submit5").addEventListener("click", function () {

    let minTekst5 = document.getElementById("input5").value

    let bokstav = document.getElementById("input5_2").value

    let antallBokstav = minTekst5.split(bokstav).length - 1;

    console.log(antallBokstav);

})



// Oppgave #7

document.getElementById("submit6").addEventListener("click", function () {

    let minTekst6 = document.getElementById("input6").value

    let vokaler = "aeiouyåæø";
    let antall = 0;

    for (let bokstav of minTekst6) {
        if (vokaler.includes(bokstav)) {
            antall++;
        }
    }

    console.log(antall);

})



// Oppgave #8

document.getElementById("submit7").addEventListener("click", function () {

    var minTekst7 = document.getElementById("input7").value;

    // Alternativ #1

    // // Tar den første bokstav
    // var førsteBokstavSjekk = minTekst7[0]

    // // Deler alle bokstaver og tar alle bokstaver fra index 1 opp til slutt
    // minTekst7 = minTekst7.split("").slice(1)

    // // Sjekker om andre bokstaver unntatt den første, ligner på den første bokstav
    // var res = minTekst7.includes(førsteBokstavSjekk)

    // // Hvis det det er en av de andre bokstavene i teksten ligner på den første, skriver den inn på console.log om at det er ingen, hvis det ingen bokstav ligner på den første da skriver den den første bokstav
    // if (res == true) {

    //     console.log("Ingen");

    // } else {

    //     console.log(førsteBokstavSjekk);

    // }


    // Alternativ #2

    var alternativ2 = minTekst7.split("")

    var checkResultat = "Ingen"

    for (let i = 0; i < alternativ2.length; i++) {

        if (alternativ2.indexOf(alternativ2[i]) == alternativ2.lastIndexOf(alternativ2[i])) {

            checkResultat = alternativ2[i]
            break;

        }

    }

    if (checkResultat == "Ingen") {

        console.log("Ingen");

    } else {

        console.log(checkResultat);

    }

})



// Oppgave #9

// Beklager jeg har ikke fått den oppgaven til å bli ferdig

document.getElementById("submit8").addEventListener("click", function () {

    var minTekst8 = document.getElementById("input8").value;

    minTekst8 = minTekst8.split("")
    
    console.log(minTekst8);

    let array2 = [];
    let ind = 4;

    for (let i = 0; i < minTekst8.length; i++) {

        if (i < ind) {
            array2.push(minTekst8[i])

        } else if (minTekst8[i] != "@"){
            array2.push("*")
        } else {
            array2.push(minTekst8[i])
            array2.push(minTekst8.slice(minTekst8[i].indexOf("@")))
        }

    }

    console.log(array2);

})