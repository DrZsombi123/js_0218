function frissit() {
    const sorok = parseInt(document.getElementById('sorokszama').value);
    const oszlopok = parseInt(document.getElementById('oszlopokszama').value);
    const osszezaras = document.getElementById('cellakosszezaras').checked;
    const vastagsag = document.getElementById('keretvastagsag').value;

    const tablaHely = document.getElementById('tablahely');

    tablaHely.innerHTML = "";

    let table = document.createElement('table');

    for (let i = 0; i < sorok; i++) {
        let tr = document.createElement('tr');

        for (let j = 0; j < oszlopok; j++) {
            let td = document.createElement('td');
            td.textContent = Math.floor(Math.random() * 9000) + 1000;
            tr.appendChild(td);
        }

        table.appendChild(tr);
    }
    table.style.border = vastagsag + "px solid black";
    table.style.borderCollapse = osszezaras ? "collapse" : "separate";
    tablaHely.appendChild(table);
}