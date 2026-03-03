let tabela = document.getElementsByTagName("tabela");
for (let i = 0; i < tabela.length; i++) {
    let tab = tabela[i];
    let linhas = tab.getAttribute("linha");
    let colunas = tab.getAttribute("coluna");
    let novaTabela = document.createElement("table");

    let colspanAttr = document.getElementsByTagName("expand");
    let matriz = [];
    for (let w = 0; w < colspanAttr.length; w++) {
        matriz.push([
            colspanAttr[w].getAttribute("linha"),
            colspanAttr[w].getAttribute("coluna"),
            colspanAttr[w].getAttribute("tamanho"),
            colspanAttr[w].getAttribute("tipo")
        ]);
    }

    let bordaAttr = tab.getAttribute("borda");
    let vetBorda = bordaAttr.split(" ");
    novaTabela.style.setProperty('--cor-borda', vetBorda[2]);
    novaTabela.style.setProperty('--tipo-borda', vetBorda[1]);
    novaTabela.style.setProperty('--tamanho-borda', vetBorda[0]);


    //matriz para controlar as posições do rowspan
    let matrizRowspan = [];
    let vetRowspan = [];

    for (let x = 0; x < linhas; x++) {
        let tr = document.createElement("tr");


        for (let y = 0; y < colunas; y++) {

            let pular = false;

            for (let z = 0; z < matrizRowspan.length; z++) {
                if (matrizRowspan[z][0] == x && matrizRowspan[z][1] == y) {
                    pular = true;
                    break
                }


            }

            if (!pular) {
                let td = document.createElement("td");
                let span = 1;
                for (let k = 0; k < matriz.length; k++) {
                    if (matriz[k][0] == x && matriz[k][1] == y) {
                        span = matriz[k][2];
                        tipo = matriz[k][3];
                        break;
                    }
                }

                if (span > 1 && tipo == "coluna") {
                    td.setAttribute("colspan", span);
                    y += span - 1;
                }

                else if (span > 1 && tipo == "linha") {
                    td.setAttribute("rowspan", span);

                    for (let c = 1; c < span; c++) {
                        vetRowspan = [x + c, y];
                        matrizRowspan.push(vetRowspan);
                    }

                }

                tr.appendChild(td);
            }



        }
        novaTabela.appendChild(tr);
    }
    tab.appendChild(novaTabela);

}
