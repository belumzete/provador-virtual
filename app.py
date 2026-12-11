from flask import Flask, render_template, request

app = Flask(__name__)

TONS_PELE = [
    "#e8c6a5", "#c99570", "#986747", "#593a2c", "#30221d"
]

TABELA = {
    "PP":  {"busto": (70, 80),   "cintura": (50, 62),  "quadril": (80, 90)},
    "P":   {"busto": (81, 88),   "cintura": (63, 70),  "quadril": (91, 98)},
    "M":   {"busto": (89, 96),   "cintura": (71, 78),  "quadril": (99, 106)},
    "G":   {"busto": (97, 104),  "cintura": (79, 86),  "quadril": (107, 114)},
    "GG":  {"busto": (105, 115), "cintura": (87, 96),  "quadril": (115, 125)},
    "XGG": {"busto": (116, 140), "cintura": (97, 130), "quadril": (126, 150)}
}

CAMPOS = {
    "altura": (140, 210),
    "peso": (2, 120),
    "idade": (13, 90),
    "busto": (65, 140),
    "cintura": (50, 130),
    "quadril": (70, 150)
}


def limitar(valor, minimo, maximo):
    return max(minimo, min(valor, maximo))


def analisar_caimento(medidas):
    tamanhos_chaves = list(TABELA.keys())
    indices = []

    for parte, valor in medidas.items():
        melhor_distancia = float("inf")
        melhor_index = 2  # Padrão M

        for idx, (tamanho, faixas) in enumerate(TABELA.items()):
            minimo, maximo = faixas[parte]
            if minimo <= valor <= maximo:
                melhor_index = idx
                break
            else:
                centro = (minimo + maximo) / 2
                distancia = abs(valor - centro)
                if distancia < melhor_distancia:
                    melhor_distancia = distancia
                    melhor_index = idx

        indices.append(melhor_index)

    media_index = round(sum(indices) / len(indices))
    tamanho_sugerido = tamanhos_chaves[media_index]

    faixas_sugeridas = TABELA[tamanho_sugerido]
    detalhes = []
    status_linhas = {}

    for parte, valor in medidas.items():
        minimo, maximo = faixas_sugeridas[parte]

        if valor < minimo:
            detalhes.append((parte.capitalize(), "um pouco folgado/largo"))
            status_linhas[parte] = "folgado"
        elif valor > maximo:
            detalhes.append((parte.capitalize(), "mais justo/apertado"))
            status_linhas[parte] = "justo"
        else:
            detalhes.append((parte.capitalize(), "ideal"))
            status_linhas[parte] = "ideal"

    return tamanho_sugerido, detalhes, status_linhas


@app.route("/", methods=["GET", "POST"])
def inicio():
    dados = {
        "altura": 165,
        "peso": 60,
        "idade": 25,
        "busto": 88,
        "cintura": 70,
        "quadril": 96
    }

    pele = TONS_PELE[0]
    tamanho = None
    detalhes_caimento = []
    status_linhas = {"busto": "ideal", "cintura": "ideal", "quadril": "ideal"}
    mensagem = "Preencha suas medidas para descobrir seu tamanho."

    if request.method == "POST":
        for campo, (minimo, maximo) in CAMPOS.items():
            try:
                valor = int(request.form.get(campo, dados[campo]))
                dados[campo] = limitar(valor, minimo, maximo)
            except (ValueError, TypeError):
                pass

        cores_enviadas = request.form.getlist("pele")
        if cores_enviadas:
            cor_selecionada = cores_enviadas[-1]
            if cor_selecionada in TONS_PELE:
                pele = cor_selecionada

        medidas = {
            "busto": dados["busto"],
            "cintura": dados["cintura"],
            "quadril": dados["quadril"]
        }

        tamanho, detalhes_caimento, status_linhas = analisar_caimento(medidas)
        mensagem = f"Recomendamos o tamanho {tamanho}. Veja os detalhes do caimento no seu corpo:"

    escala_altura = round(limitar(0.88 + (dados["altura"] - 140) * 0.22 / 70, 0.88, 1.10), 3)

    return render_template(
        "index.html",
        **dados,
        pele=pele,
        tamanho=tamanho,
        detalhes_caimento=detalhes_caimento,
        status_linhas=status_linhas,
        mensagem=mensagem,
        escala_altura=escala_altura
    )


if __name__ == "__main__":
    app.run(debug=True)