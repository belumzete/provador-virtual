const TABELA = {
    "PP":  { busto: [70, 80],   cintura: [50, 62],  quadril: [80, 90] },
    "P":   { busto: [81, 88],   cintura: [63, 70],  quadril: [91, 98] },
    "M":   { busto: [89, 96],   cintura: [71, 78],  quadril: [99, 106] },
    "G":   { busto: [97, 104],  cintura: [79, 86],  quadril: [107, 114] },
    "GG":  { busto: [105, 115], cintura: [87, 96],  quadril: [115, 125] },
    "XGG": { busto: [116, 140], cintura: [97, 130], quadril: [126, 150] }
};

const CAMPOS = {
    altura: [140, 210],
    peso: [2, 120],
    idade: [13, 90],
    busto: [65, 140],
    cintura: [50, 130],
    quadril: [70, 150]
};

const MODELOS_PNG = {
    "manequim_slim.png": {
        ombro: 44, busto: 38, cintura: 27, quadril: 42,
        coxa: 27, joelho: 17, panturrilha: 19, tornozelo: 10.5,
        manga: "regata", guiaBusto: 84, guiaCintura: 64, guiaQuadril: 92
    },
    "manequim_medio.png": {
        ombro: 49, busto: 44, cintura: 31, quadril: 49,
        coxa: 32, joelho: 19.5, panturrilha: 22, tornozelo: 11.5,
        manga: "curta", guiaBusto: 96, guiaCintura: 72, guiaQuadril: 106
    },
    "manequim_curvy.png": {
        ombro: 48, busto: 46, cintura: 31, quadril: 58,
        coxa: 38, joelho: 21.5, panturrilha: 24.5, tornozelo: 12,
        manga: "longa", guiaBusto: 100, guiaCintura: 72, guiaQuadril: 124
    },
    "manequim_plus.png": {
        ombro: 57, busto: 56, cintura: 46, quadril: 66,
        coxa: 44, joelho: 25, panturrilha: 28, tornozelo: 13.5,
        manga: "regata", guiaBusto: 120, guiaCintura: 100, guiaQuadril: 140
    }
};

function limitar(valor, minimo, maximo) {
    return Math.max(minimo, Math.min(valor, maximo));
}

function escolherImagemManequim(dados) {
    if (dados.busto >= 105 || dados.quadril >= 115 || dados.peso >= 85) {
        return "manequim_plus.png";
    } else if ((dados.quadril - dados.cintura) >= 28) {
        return "manequim_curvy.png";
    } else if (dados.busto <= 82 && dados.quadril <= 92) {
        return "manequim_slim.png";
    }
    return "manequim_medio.png";
}

function gerarDataUrlManequim(nomeArquivo, corPele) {
    const m = MODELOS_PNG[nomeArquivo];
    const cx = 180;

    const mangaEsq = m.manga === "longa"
        ? `<path d="M ${cx - m.ombro + 2} 134 C ${cx - m.ombro - 14} 145, ${cx - m.ombro - 20} 210, ${cx - m.ombro - 23} 285 L ${cx - m.ombro - 12} 287 C ${cx - m.ombro - 9} 225, ${cx - m.ombro - 4} 175, ${cx - m.busto + 1} 156 Z" fill="url(#bodyBranco)" stroke="#d5d3ce" stroke-width="0.8"/>`
        : m.manga === "curta"
        ? `<path d="M ${cx - m.ombro + 2} 134 C ${cx - m.ombro - 10} 142, ${cx - m.ombro - 14} 170, ${cx - m.ombro - 16} 192 L ${cx - m.busto - 6} 195 C ${cx - m.busto - 4} 176, ${cx - m.busto - 1} 160, ${cx - m.busto + 1} 154 Z" fill="url(#bodyBranco)" stroke="#d5d3ce" stroke-width="0.8"/>`
        : "";

    const mangaDir = m.manga === "longa"
        ? `<path d="M ${cx + m.ombro - 2} 134 C ${cx + m.ombro + 14} 145, ${cx + m.ombro + 20} 210, ${cx + m.ombro + 23} 285 L ${cx + m.ombro + 12} 287 C ${cx + m.ombro + 9} 225, ${cx + m.ombro + 4} 175, ${cx + m.busto - 1} 156 Z" fill="url(#bodyBranco)" stroke="#d5d3ce" stroke-width="0.8"/>`
        : m.manga === "curta"
        ? `<path d="M ${cx + m.ombro - 2} 134 C ${cx + m.ombro + 10} 142, ${cx + m.ombro + 14} 170, ${cx + m.ombro + 16} 192 L ${cx + m.busto + 6} 195 C ${cx + m.busto + 4} 176, ${cx + m.busto + 1} 160, ${cx + m.busto - 1} 154 Z" fill="url(#bodyBranco)" stroke="#d5d3ce" stroke-width="0.8"/>`
        : "";

    const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" width="360" height="660" viewBox="0 0 360 660">
        <defs>
            <linearGradient id="volume3D" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1a0f08" stop-opacity="0.34"/>
                <stop offset="18%" stop-color="#ffffff" stop-opacity="0.22"/>
                <stop offset="38%" stop-color="#ffffff" stop-opacity="0.06"/>
                <stop offset="72%" stop-color="#1a0f08" stop-opacity="0.12"/>
                <stop offset="100%" stop-color="#1a0f08" stop-opacity="0.38"/>
            </linearGradient>

            <linearGradient id="luzSuperior" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"/>
                <stop offset="45%" stop-color="#ffffff" stop-opacity="0.0"/>
                <stop offset="100%" stop-color="#1a0f08" stop-opacity="0.20"/>
            </linearGradient>

            <radialGradient id="brilhoPele" cx="38%" cy="32%" r="60%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/>
                <stop offset="60%" stop-color="#ffffff" stop-opacity="0.0"/>
                <stop offset="100%" stop-color="#000000" stop-opacity="0.18"/>
            </radialGradient>

            <linearGradient id="bodyBranco" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#dcdad5"/>
                <stop offset="22%" stop-color="#ffffff"/>
                <stop offset="50%" stop-color="#fbfaf8"/>
                <stop offset="80%" stop-color="#eae8e3"/>
                <stop offset="100%" stop-color="#cfcdc7"/>
            </linearGradient>

            <radialGradient id="sombraChao" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#2c281e" stop-opacity="0.36"/>
                <stop offset="55%" stop-color="#2c281e" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="#2c281e" stop-opacity="0"/>
            </radialGradient>

            <filter id="blurSuave" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.2"/>
            </filter>
            <filter id="blurFino" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.6"/>
            </filter>
        </defs>

        <ellipse cx="${cx}" cy="628" rx="${m.quadril + 22}" ry="12" fill="url(#sombraChao)"/>
        <ellipse cx="${cx - m.tornozelo - 8}" cy="626" rx="14" ry="4" fill="#1a0f08" opacity="0.28" filter="url(#blurFino)"/>
        <ellipse cx="${cx + m.tornozelo + 8}" cy="626" rx="14" ry="4" fill="#1a0f08" opacity="0.28" filter="url(#blurFino)"/>

        <g>
            <path id="p-braco-e" d="M ${cx - m.ombro + 2} 135 C ${cx - m.ombro - 14} 145, ${cx - m.ombro - 20} 210, ${cx - m.ombro - 24} 295 C ${cx - m.ombro - 26} 316, ${cx - m.ombro - 21} 335, ${cx - m.ombro - 15} 342 C ${cx - m.ombro - 11} 346, ${cx - m.ombro - 7} 338, ${cx - m.ombro - 9} 324 C ${cx - m.ombro - 11} 310, ${cx - m.ombro - 11} 295, ${cx - m.ombro - 10} 285 C ${cx - m.ombro - 7} 230, ${cx - m.ombro - 3} 180, ${cx - m.busto + 2} 156 Z" fill="${corPele}"/>
            <use href="#p-braco-e" fill="url(#volume3D)"/>
            <use href="#p-braco-e" fill="url(#luzSuperior)"/>
            <path d="M ${cx - m.ombro + 2} 137 Q ${cx - m.ombro - 5} 148 ${cx - m.busto + 1} 156" stroke="#000" stroke-opacity="0.16" stroke-width="0.9" fill="none"/>
            <path d="M ${cx - m.ombro - 23} 293 Q ${cx - m.ombro - 16} 296 ${cx - m.ombro - 10} 293" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" fill="none"/>
        </g>

        <g>
            <path id="p-braco-d" d="M ${cx + m.ombro - 2} 135 C ${cx + m.ombro + 14} 145, ${cx + m.ombro + 20} 210, ${cx + m.ombro + 24} 295 C ${cx + m.ombro + 26} 316, ${cx + m.ombro + 21} 335, ${cx + m.ombro + 15} 342 C ${cx + m.ombro + 11} 346, ${cx + m.ombro + 7} 338, ${cx + m.ombro + 9} 324 C ${cx + m.ombro + 11} 310, ${cx + m.ombro + 11} 295, ${cx + m.ombro + 10} 285 C ${cx + m.ombro + 7} 230, ${cx + m.ombro + 3} 180, ${cx + m.busto - 2} 156 Z" fill="${corPele}"/>
            <use href="#p-braco-d" fill="url(#volume3D)"/>
            <use href="#p-braco-d" fill="url(#luzSuperior)"/>
            <path d="M ${cx + m.ombro - 2} 137 Q ${cx + m.ombro + 5} 148 ${cx + m.busto - 1} 156" stroke="#000" stroke-opacity="0.16" stroke-width="0.9" fill="none"/>
            <path d="M ${cx + m.ombro + 23} 293 Q ${cx + m.ombro + 16} 296 ${cx + m.ombro + 10} 293" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" fill="none"/>
        </g>

        <g>
            <path id="p-perna-e" d="M ${cx - m.quadril + 3} 325 C ${cx - m.quadril - 4} 372, ${cx - m.coxa - 7} 422, ${cx - m.joelho - 13} 472 C ${cx - m.panturrilha - 14} 512, ${cx - m.panturrilha - 10} 556, ${cx - m.tornozelo - 13} 602 C ${cx - m.tornozelo - 15} 615, ${cx - m.tornozelo - 19} 624, ${cx - m.tornozelo - 10} 626 C ${cx - 12} 627, ${cx - 8} 618, ${cx - 10} 602 C ${cx - 7} 562, ${cx - 4} 520, ${cx - 6} 472 C ${cx - 4} 422, ${cx - 2} 375, ${cx - 2} 348 Z" fill="${corPele}"/>
            <use href="#p-perna-e" fill="url(#volume3D)"/>
            <use href="#p-perna-e" fill="url(#luzSuperior)"/>
            <ellipse cx="${cx - m.coxa * 0.62}" cy="395" rx="${m.coxa * 0.24}" ry="42" fill="#ffffff" opacity="0.14" filter="url(#blurSuave)"/>
            <ellipse cx="${cx - m.joelho * 0.65}" cy="468" rx="7" ry="10" fill="#ffffff" opacity="0.18" filter="url(#blurFino)"/>
            <path d="M ${cx - m.joelho - 4} 475 Q ${cx - m.joelho * 0.65} 479 ${cx - 11} 475" stroke="#000" stroke-opacity="0.12" stroke-width="1.2" fill="none" filter="url(#blurFino)"/>
            <ellipse cx="${cx - m.panturrilha * 0.55}" cy="535" rx="4.5" ry="38" fill="#ffffff" opacity="0.14" filter="url(#blurSuave)"/>
        </g>

        <g>
            <path id="p-perna-d" d="M ${cx + m.quadril - 3} 325 C ${cx + m.quadril + 4} 372, ${cx + m.coxa + 7} 422, ${cx + m.joelho + 13} 472 C ${cx + m.panturrilha + 14} 512, ${cx + m.panturrilha + 10} 556, ${cx + m.tornozelo + 13} 602 C ${cx + m.tornozelo + 15} 615, ${cx + m.tornozelo + 19} 624, ${cx + m.tornozelo + 10} 626 C ${cx + 12} 627, ${cx + 8} 618, ${cx + 10} 602 C ${cx + 7} 562, ${cx + 4} 520, ${cx + 6} 472 C ${cx + 4} 422, ${cx + 2} 375, ${cx + 2} 348 Z" fill="${corPele}"/>
            <use href="#p-perna-d" fill="url(#volume3D)"/>
            <use href="#p-perna-d" fill="url(#luzSuperior)"/>
            <ellipse cx="${cx + m.coxa * 0.62}" cy="395" rx="${m.coxa * 0.24}" ry="42" fill="#ffffff" opacity="0.14" filter="url(#blurSuave)"/>
            <ellipse cx="${cx + m.joelho * 0.65}" cy="468" rx="7" ry="10" fill="#ffffff" opacity="0.18" filter="url(#blurFino)"/>
            <path d="M ${cx + 11} 475 Q ${cx + m.joelho * 0.65} 479 ${cx + m.joelho + 4} 475" stroke="#000" stroke-opacity="0.12" stroke-width="1.2" fill="none" filter="url(#blurFino)"/>
            <ellipse cx="${cx + m.panturrilha * 0.55}" cy="535" rx="4.5" ry="38" fill="#ffffff" opacity="0.14" filter="url(#blurSuave)"/>
        </g>

        <g>
            <path id="p-pescoco" d="M ${cx - 15} 92 L ${cx - 18} 126 C ${cx - 8} 134, ${cx + 8} 134, ${cx + 18} 126 L ${cx + 15} 92 Z" fill="${corPele}"/>
            <use href="#p-pescoco" fill="url(#volume3D)"/>
            <ellipse cx="${cx}" cy="98" rx="14" ry="6" fill="#000000" opacity="0.22" filter="url(#blurFino)"/>
        </g>

        <g>
            <ellipse cx="${cx - 24.5}" cy="67" rx="3" ry="7.5" fill="${corPele}"/>
            <ellipse cx="${cx + 24.5}" cy="67" rx="3" ry="7.5" fill="${corPele}"/>

            <path id="p-cabeca"
                  d="M ${cx} 29
                     C ${cx + 16} 29, ${cx + 25} 42, ${cx + 24.5} 61
                     C ${cx + 24} 78, ${cx + 15} 94, ${cx} 97
                     C ${cx - 15} 94, ${cx - 24} 78, ${cx - 24.5} 61
                     C ${cx - 25} 42, ${cx - 16} 29, ${cx} 29 Z"
                  fill="${corPele}"/>
            <use href="#p-cabeca" fill="url(#brilhoPele)"/>
            <use href="#p-cabeca" fill="url(#volume3D)"/>

            <ellipse cx="${cx - 9}" cy="61" rx="6" ry="3.2" fill="#000" opacity="0.08" filter="url(#blurFino)"/>
            <ellipse cx="${cx + 9}" cy="61" rx="6" ry="3.2" fill="#000" opacity="0.08" filter="url(#blurFino)"/>
            <path d="M ${cx - 15} 57 Q ${cx - 9} 54 ${cx - 3.5} 58 M ${cx + 3.5} 58 Q ${cx + 9} 54 ${cx + 15} 57" stroke="#000" stroke-opacity="0.16" stroke-width="1.3" fill="none" stroke-linecap="round"/>
            <path d="M ${cx - 1} 57 L ${cx - 2} 71 Q ${cx} 73 ${cx + 2} 71 L ${cx + 1} 57" fill="#ffffff" opacity="0.16" filter="url(#blurFino)"/>
            <path d="M ${cx - 6.5} 80 Q ${cx} 78.5 ${cx + 6.5} 80 Q ${cx} 82.5 ${cx - 6.5} 80 Z" fill="#000" opacity="0.10"/>
            <ellipse cx="${cx}" cy="84.5" rx="5" ry="2.2" fill="#000" opacity="0.10" filter="url(#blurFino)"/>
        </g>

        <g>
            <path id="p-tronco" d="M ${cx - 18} 124 C ${cx - 32} 127, ${cx - m.ombro} 130, ${cx - m.ombro + 2} 145 C ${cx - m.busto} 165, ${cx - m.busto} 188, ${cx - m.cintura} 225 C ${cx - m.cintura} 252, ${cx - m.quadril} 285, ${cx - m.quadril + 3} 325 Q ${cx} 358 ${cx + m.quadril - 3} 325 C ${cx + m.quadril} 285, ${cx + m.cintura} 252, ${cx + m.cintura} 225 C ${cx + m.busto} 188, ${cx + m.busto} 165, ${cx + m.ombro - 2} 145 C ${cx + m.ombro} 130, ${cx + 32} 127, ${cx + 18} 124 Z" fill="${corPele}"/>
            <use href="#p-tronco" fill="url(#volume3D)"/>
            <use href="#p-tronco" fill="url(#luzSuperior)"/>

            <path d="M ${cx - 5} 129 Q ${cx - 19} 131 ${cx - m.ombro + 10} 128" stroke="#000" stroke-opacity="0.15" stroke-width="1.3" fill="none" stroke-linecap="round" filter="url(#blurFino)"/>
            <path d="M ${cx + 5} 129 Q ${cx + 19} 131 ${cx + m.ombro - 10} 128" stroke="#000" stroke-opacity="0.15" stroke-width="1.3" fill="none" stroke-linecap="round" filter="url(#blurFino)"/>
            <path d="M ${cx - 6} 127.5 Q ${cx - 19} 129.5 ${cx - m.ombro + 12} 126.5" stroke="#fff" stroke-opacity="0.22" stroke-width="1.1" fill="none" stroke-linecap="round"/>
            <path d="M ${cx + 6} 127.5 Q ${cx + 19} 129.5 ${cx + m.ombro - 12} 126.5" stroke="#fff" stroke-opacity="0.22" stroke-width="1.1" fill="none" stroke-linecap="round"/>
        </g>

        ${mangaEsq}
        ${mangaDir}

        <g>
            <path d="M ${cx - 22} 125 C ${cx - 12} 144, ${cx + 12} 144, ${cx + 22} 125 L ${cx + m.ombro - 12} 129 C ${cx + m.busto - 1} 158, ${cx + m.busto - 1} 186, ${cx + m.cintura} 225 C ${cx + m.cintura} 252, ${cx + m.quadril - 2} 282, ${cx + m.quadril - 4} 314 C ${cx + 22} 324, ${cx + 10} 352, ${cx} 352 C ${cx - 10} 352, ${cx - 22} 324, ${cx - m.quadril + 4} 314 C ${cx - m.quadril + 2} 282, ${cx - m.cintura} 252, ${cx - m.cintura} 225 C ${cx - m.busto + 1} 186, ${cx - m.busto + 1} 158, ${cx - m.ombro + 12} 129 Z" fill="url(#bodyBranco)" stroke="#d2d0ca" stroke-width="1"/>

            <ellipse cx="${cx - m.busto * 0.42}" cy="172" rx="${m.busto * 0.34}" ry="18" fill="#ffffff" opacity="0.6" filter="url(#blurSuave)"/>
            <ellipse cx="${cx + m.busto * 0.42}" cy="172" rx="${m.busto * 0.34}" ry="18" fill="#ffffff" opacity="0.6" filter="url(#blurSuave)"/>
            <path d="M ${cx - m.busto * 0.72} 183 Q ${cx - m.busto * 0.42} 195 ${cx - 4} 184" stroke="#000" stroke-opacity="0.11" stroke-width="2" fill="none" filter="url(#blurFino)"/>
            <path d="M ${cx + 4} 184 Q ${cx + m.busto * 0.42} 195 ${cx + m.busto * 0.72} 183" stroke="#000" stroke-opacity="0.11" stroke-width="2" fill="none" filter="url(#blurFino)"/>

            <path d="M ${cx - m.busto * 0.45} 132 C ${cx - m.busto * 0.48} 175, ${cx - m.cintura * 0.55} 225, ${cx - m.quadril * 0.48} 316" stroke="#c8c5be" stroke-width="0.7" fill="none" stroke-dasharray="2 1.5"/>
            <path d="M ${cx + m.busto * 0.45} 132 C ${cx + m.busto * 0.48} 175, ${cx + m.cintura * 0.55} 225, ${cx + m.quadril * 0.48} 316" stroke="#c8c5be" stroke-width="0.7" fill="none" stroke-dasharray="2 1.5"/>
        </g>
    </svg>`;

    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString);
}

function analisarCaimento(medidas) {
    const tamanhosChaves = Object.keys(TABELA);
    const indices = [];

    for (const [parte, valor] of Object.entries(medidas)) {
        let melhorDistancia = Infinity;
        let melhorIndex = 2;

        tamanhosChaves.forEach((tamanho, idx) => {
            const [minimo, maximo] = TABELA[tamanho][parte];
            if (valor >= minimo && valor <= maximo) {
                melhorIndex = idx;
                melhorDistancia = 0;
            } else if (melhorDistancia !== 0) {
                const centro = (minimo + maximo) / 2;
                const distancia = Math.abs(valor - centro);
                if (distancia < melhorDistancia) {
                    melhorDistancia = distancia;
                    melhorIndex = idx;
                }
            }
        });
        indices.push(melhorIndex);
    }

    const mediaIndex = Math.round(indices.reduce((a, b) => a + b, 0) / indices.length);
    const tamanhoSugerido = tamanhosChaves[mediaIndex];
    const faixasSugeridas = TABELA[tamanhoSugerido];
    const detalhes = [];
    const statusLinhas = {};

    for (const [parte, valor] of Object.entries(medidas)) {
        const [minimo, maximo] = faixasSugeridas[parte];
        const nomeParte = parte.charAt(0).toUpperCase() + parte.slice(1);

        if (valor < minimo) {
            detalhes.push({ parte: nomeParte, obs: "um pouco folgado/largo" });
            statusLinhas[parte] = "folgado";
        } else if (valor > maximo) {
            detalhes.push({ parte: nomeParte, obs: "mais justo/apertado" });
            statusLinhas[parte] = "justo";
        } else {
            detalhes.push({ parte: nomeParte, obs: "ideal" });
            statusLinhas[parte] = "ideal";
        }
    }

    return { tamanhoSugerido, detalhes, statusLinhas };
}

document.addEventListener("DOMContentLoaded", () => {
    const inputPeleHidden = document.getElementById("input-pele");
    let peleAtual = inputPeleHidden ? inputPeleHidden.value : "#e8c6a5";

    function atualizarVisual() {
        const dados = {};
        for (const [campo, [minimo, maximo]] of Object.entries(CAMPOS)) {
            const el = document.getElementById(campo);
            if (!el) continue;
            const val = parseFloat(el.value);
            dados[campo] = isNaN(val) ? minimo : limitar(val, minimo, maximo);
        }

        const nomeModelo = escolherImagemManequim(dados);
        const configModelo = MODELOS_PNG[nomeModelo];

        const imgEl = document.getElementById("img-manequim");
        if (imgEl) {
            imgEl.src = gerarDataUrlManequim(nomeModelo, peleAtual);
        }

        const wrapper = document.getElementById("manequim-wrapper");
        if (wrapper) {
            const escalaAltura = +(limitar(0.88 + (dados.altura - 140) * 0.22 / 70, 0.88, 1.10)).toFixed(3);
            wrapper.style.transform = `scaleY(${escalaAltura})`;
        }

        const { tamanhoSugerido, detalhes, statusLinhas } = analisarCaimento({
            busto: dados.busto,
            cintura: dados.cintura,
            quadril: dados.quadril
        });

        ["busto", "cintura", "quadril"].forEach(parte => {
            const linhaEl = document.getElementById(`guia-${parte}`);
            if (!linhaEl) return;
            linhaEl.className = `linha-${parte} ${statusLinhas[parte]}`;
            const larguraKey = `guia${parte.charAt(0).toUpperCase() + parte.slice(1)}`;
            linhaEl.style.width = `${configModelo[larguraKey]}px`;
        });

        const tituloEl = document.getElementById("resultado-titulo");
        const msgEl = document.getElementById("resultado-mensagem");
        const listaEl = document.getElementById("resultado-lista");

        if (tituloEl) tituloEl.textContent = `Seu tamanho sugerido: ${tamanhoSugerido}`;
        if (msgEl) msgEl.textContent = `Recomendamos o tamanho ${tamanhoSugerido}. Veja os detalhes do caimento no seu corpo:`;
        if (listaEl) {
            listaEl.innerHTML = detalhes
                .map(d => `<li><strong>${d.parte}:</strong> ${d.obs}.</li>`)
                .join("");
        }
    }

    Object.keys(CAMPOS).forEach(campo => {
        const el = document.getElementById(campo);
        if (el) {
            el.addEventListener("input", atualizarVisual);
        }
    });

    document.querySelectorAll(".tom").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            peleAtual = btn.value;
            if (inputPeleHidden) inputPeleHidden.value = peleAtual;

            document.querySelectorAll(".tom").forEach(b => b.classList.remove("ativo"));
            btn.classList.add("ativo");
            atualizarVisual();
        });
    });

    atualizarVisual();
});