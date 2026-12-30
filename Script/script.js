"use strict";

/* CalculoKmLitros | Lógica da calculadora e recursos do PWA. */

// 1. Referências aos elementos do HTML
const formulario = document.getElementById("formConsumo");
const resultado = document.getElementById("resultado");
const areaWhatsApp = document.getElementById("areaWhatsApp");
const compartilhar = document.getElementById("compartilhar");
const telefone = document.getElementById("telefone");

const modoCalculo = document.getElementById("modoCalculo");
const modoInicial = document.getElementById("modoInicial");
const campoLitros = document.getElementById("campoLitros");
const litrosInput = document.getElementById("litros");
const kmInput = document.getElementById("km");
const labelKm = document.getElementById("labelKm");
const botaoCalcular = document.getElementById("botaoCalcular");

const incluirLocalizacao =
    document.getElementById("incluirLocalizacao");

const obterLocalizacao =
    document.getElementById("obterLocalizacao");

const statusLocalizacao =
    document.getElementById("statusLocalizacao");

// 2. Localização opcional: só é enviada com autorização
let localizacaoTexto = "";

function limparLocalizacao() {
    incluirLocalizacao.checked = false;
    obterLocalizacao.hidden = true;
    obterLocalizacao.disabled = false;
    localizacaoTexto = "";
    statusLocalizacao.textContent = "";
}

incluirLocalizacao.addEventListener("change", function () {
    localizacaoTexto = "";
    statusLocalizacao.textContent = "";

    obterLocalizacao.hidden = !this.checked;
});

obterLocalizacao.addEventListener("click", function () {
    if (!navigator.geolocation) {
        statusLocalizacao.textContent =
            "Localização indisponível neste dispositivo.";
        return;
    }

    obterLocalizacao.disabled = true;
    statusLocalizacao.textContent = "Obtendo localização...";

    navigator.geolocation.getCurrentPosition(
        function (posicao) {
            const lat = posicao.coords.latitude.toFixed(6);
            const lon = posicao.coords.longitude.toFixed(6);

            const coordenadas = `${lat},${lon}`;

            const mapa =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(coordenadas);

            localizacaoTexto =
                `\n\n*Local do abastecimento*\n` +
                `Latitude: ${lat}\n` +
                `Longitude: ${lon}\n` +
                `Ver no Google Maps:\n${mapa}`;

            statusLocalizacao.textContent =
                "Localização obtida com sucesso.";

            obterLocalizacao.disabled = false;
        },
        function () {
            localizacaoTexto = "";
            statusLocalizacao.textContent =
                "Não foi possível obter a localização. " +
                "Você pode enviar sem ela.";

            obterLocalizacao.disabled = false;
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
});

// 3. Estado e formatação dos valores
let primeiroUso = false;
let mensagemWhatsApp = "";

const formatar = (valor) =>
    valor.toLocaleString("pt-BR", {
        maximumFractionDigits: 2
    });

// Aceita apenas digitos e uma virgula decimal
// 4. Validação dos campos decimais
function limparDecimal(valor) {
    let texto = valor.replace(/\./g, ",");
    texto = texto.replace(/[^\d,]/g, "");

    const partes = texto.split(",");

    return partes.length > 1
        ? partes[0] + "," + partes.slice(1).join("")
        : partes[0];
}

// Converter virgula para ponto para calcular
function obterNumero(campo) {
    const texto = campo.value.trim();

    if (!/^\d+(,\d+)?$/.test(texto)) {
        return NaN;
    }

    return Number(texto.replace(",", "."));
}

function limparResultado() {
    resultado.textContent = "";
    areaWhatsApp.hidden = true;
    mensagemWhatsApp = "";
}

// Validacao enquanto digita ou cola
[kmInput, litrosInput].forEach(campo => {
    campo.addEventListener("input", function () {
        const valorLimpo = limparDecimal(this.value);

        if (this.value !== valorLimpo) {
            this.value = valorLimpo;
        }

        limparResultado();
    });
});

// WhatsApp: somente numeros
telefone.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});

// 5. Alternância entre cálculo e registro inicial
function alterarModo(inicial) {
    primeiroUso = inicial;

    modoCalculo.classList.toggle("modo-ativo", !inicial);
    modoInicial.classList.toggle("modo-ativo", inicial);

    campoLitros.hidden = inicial;
    litrosInput.required = !inicial;

    labelKm.textContent = inicial
        ? "Quilometragem atual do veículo"
        : "Quilometros percorridos";

    botaoCalcular.textContent = inicial
        ? "Registrar quilometragem inicial"
        : "Calcular consumo";

    kmInput.value = "";
    litrosInput.value = "";

    limparResultado();
}

modoCalculo.addEventListener("click", () => alterarModo(false));
modoInicial.addEventListener("click", () => alterarModo(true));

// 6. Cálculo ou registro inicial; prepara mensagem com data e hora
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    limparResultado();

    const km = obterNumero(kmInput);
    const litros = obterNumero(litrosInput);

    if (!Number.isFinite(km) || km <= 0) {
        resultado.textContent = "Informe uma quilometragem válida.";
        kmInput.focus();
        return;
    }

    // Data e hora do dispositivo no momento do cálculo
    const agora = new Date();

    const dataHora = agora.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
	const dataHoraFormatada = dataHora.replace(",", "");


    if (primeiroUso) {
        resultado.textContent =
            `Quilometragem inicial: ${formatar(km)} km`;

        mensagemWhatsApp =
            `Registro inicial de quilometragem\n\n` +
            `Data e hora: ${dataHoraFormatada}\n` +
            `Quilometragem atual: ${formatar(km)} km\n\n` +
            `Guarde este registro para o próximo abastecimento.`;

    } else {
        if (!Number.isFinite(litros) || litros <= 0) {
            resultado.textContent =
                "Informe uma quantidade de litros válida.";
            litrosInput.focus();
            return;
        }

        const consumo = km / litros;

        resultado.textContent =
            `Consumo médio: ${formatar(consumo)} km/L`;

        mensagemWhatsApp =
            `Resultado do consumo de combustível\n\n` +
            `Data e hora: ${dataHoraFormatada}\n` +
            `Distância: ${formatar(km)} km\n` +
            `Litros abastecidos: ${formatar(litros)} L\n` +
            `*Consumo médio: ${formatar(consumo)} km/L*`;
    }

    areaWhatsApp.hidden = false;
});

// 7. WhatsApp: abre mensagem pronta, sem envio automático
compartilhar.addEventListener("click", function () {
    if (!mensagemWhatsApp) return;

    let numero = telefone.value.replace(/\D/g, "");

    if (numero.length === 10 || numero.length === 11) {
        numero = "55" + numero;
    }

    if (!/^55\d{10,11}$/.test(numero)) {
        alert("Informe um WhatsApp brasileiro com DDD.");
        telefone.focus();
        return;
    }

    const url =
        `https://wa.me/${numero}?text=` +
        encodeURIComponent(
			mensagemWhatsApp +
			(incluirLocalizacao.checked ? localizacaoTexto : "")
		);

    window.open(url, "_blank", "noopener,noreferrer");

	// Limpar os campos
	formulario.reset();
	telefone.value = "";

	// Voltar ao modo Calcular consumo
	alterarModo(false);

	// Garantir que o resultado desapareca
	limparResultado();
	
	limparLocalizacao();
});

// Registrar o Service Worker do PWA
// Atualizacao controlada do PWA
// 8. PWA: detecta nova versão e pede autorização para atualizar
if ("serviceWorker" in navigator) {
    const aviso = document.getElementById("avisoAtualizacao");
    const atualizarAgora = document.getElementById("atualizarAgora");
    const atualizarDepois = document.getElementById("atualizarDepois");

    let workerAguardando = null;
    let atualizando = false;

    function mostrarAtualizacao(worker) {
        workerAguardando = worker;
        aviso.hidden = false;
    }

    function acompanharInstalacao(registro) {
        const novoWorker = registro.installing;

        if (!novoWorker) return;

        novoWorker.addEventListener("statechange", () => {
            if (novoWorker.state === "installed" &&
                navigator.serviceWorker.controller) {
                mostrarAtualizacao(registro.waiting || novoWorker);
            }
        });
    }

    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./service-worker.js")
            .then((registro) => {

                if (registro.waiting &&
                    navigator.serviceWorker.controller) {
                    mostrarAtualizacao(registro.waiting);
                }

                registro.addEventListener("updatefound", () => {
                    acompanharInstalacao(registro);
                });

                // Verificar se existe uma versao nova
                registro.update().catch(console.error);
            })
            .catch((erro) => {
                console.error("Erro no Service Worker:", erro);
            });
    });

    atualizarAgora.addEventListener("click", () => {
        if (!workerAguardando) return;

        atualizando = true;
        atualizarAgora.disabled = true;

        workerAguardando.postMessage({
            type: "ATIVAR_ATUALIZACAO"
        });
    });

    atualizarDepois.addEventListener("click", () => {
        aviso.hidden = true;
    });

    navigator.serviceWorker.addEventListener(
        "controllerchange",
        () => {
            if (atualizando) {
                window.location.reload();
            }
        }
    );
}

// Compartilhamento do aplicativo
// 9. Divulgação: compartilha o link do app, com cópia como alternativa
const compartilharApp =
    document.getElementById("compartilharApp");

const statusCompartilhamento =
    document.getElementById("statusCompartilhamento");

const linkAplicativo =
    "https://agostinibr.github.io/CalculoKmLitros/";

compartilharApp.addEventListener("click", async function () {

    const dados = {
        title: "Calculadora de Consumo Km/L",
        text: "Conheça esta calculadora gratuita de consumo de combustível!",
        url: linkAplicativo
    };

    if (navigator.share) {
        try {
            await navigator.share(dados);
            return;
        } catch (erro) {
            if (erro.name === "AbortError") {
                return;
            }
        }
    }

    // Alternativa para navegadores sem compartilhamento
    try {
        await navigator.clipboard.writeText(linkAplicativo);

        statusCompartilhamento.textContent =
            "Link copiado! Compartilhe com seus amigos.";
    } catch (erro) {
        statusCompartilhamento.textContent =
            "Não foi possível copiar o link automaticamente.";

        window.prompt(
            "Copie o endereço do aplicativo:",
            linkAplicativo
        );
    }
});

// ============================================
// Instalacao do PWA
// ============================================

const instalarApp = document.getElementById("instalarApp");
const areaInstalacao = document.getElementById("areaInstalacao");
const statusInstalacao = document.getElementById("statusInstalacao");

let eventoInstalacao = null;

// Verifica se o aplicativo ja esta aberto como PWA
function aplicativoInstalado() {
    return window.matchMedia("(display-mode: standalone)").matches ||
           window.navigator.standalone === true;
}

// Esconde o convite quando o app ja esta instalado
if (aplicativoInstalado()) {
    areaInstalacao.hidden = true;
}

// O navegador informa quando a instalacao pode ser oferecida
window.addEventListener("beforeinstallprompt", function (evento) {
    evento.preventDefault();

    eventoInstalacao = evento;

    if (!aplicativoInstalado()) {
        areaInstalacao.hidden = false;
    }
});

// Usuario solicita a instalacao
instalarApp.addEventListener("click", async function () {

    if (eventoInstalacao) {
        const evento = eventoInstalacao;
        eventoInstalacao = null;

        try {
            await evento.prompt();

            const escolha = await evento.userChoice;

            if (escolha.outcome === "accepted") {
                statusInstalacao.textContent =
                    "Instalacao solicitada com sucesso.";
            } else {
                statusInstalacao.textContent =
                    "Voce pode instalar o aplicativo quando desejar.";
            }
        } catch (erro) {
            statusInstalacao.textContent =
                "Use o menu do navegador para instalar o aplicativo.";
        }

    } else {
		const ehIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

		if (ehIOS) {
			statusInstalacao.textContent =
				"No Safari, toque em Compartilhar, escolha " +
				"'Adicionar à Tela de Início' e confirme em Adicionar.";
		} else {
			statusInstalacao.textContent =
				"Abra o menu do navegador e escolha " +
				"'Instalar app' ou 'Adicionar à tela inicial'.";
		}
	}
});

// Oculta o convite quando a instalacao e concluida
window.addEventListener("appinstalled", function () {
    eventoInstalacao = null;
    areaInstalacao.hidden = true;
});