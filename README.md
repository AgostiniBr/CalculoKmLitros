<div align="center">

<img src="Images/logotipo.png" alt="Logotipo CalculoKmLitros" width="180">

# Cálculo Km Litros

**Calculadora gratuita de consumo de combustível, instalável como PWA.**

Calcule o rendimento do veículo em **km/L**, registre a quilometragem inicial e compartilhe os resultados pelo WhatsApp, com localização opcional do abastecimento.

[**Abrir aplicativo**](https://agostinibr.github.io/CalculoKmLitros/) · [**Ver código-fonte**](https://github.com/AgostiniBr/CalculoKmLitros)

</div>

---

## Sobre o projeto

O **CalculoKmLitros** é uma aplicação web simples e responsiva, desenvolvida para facilitar o acompanhamento do consumo de combustível. Foi pensada para motoristas que querem uma ferramenta prática, sem cadastro, sem banco de dados e sem precisar instalar um aplicativo de loja.

O projeto foi construído com **HTML, CSS e JavaScript puro**, publicado gratuitamente no **GitHub Pages** e preparado para instalação como **Progressive Web App (PWA)**.

## Funcionalidades

- **Cálculo de consumo:** informe a distância percorrida e os litros abastecidos para obter o resultado em km/L.
- **Primeiro uso:** registre a quilometragem atual como referência para o próximo abastecimento, sem gerar um cálculo indevido.
- **Valores decimais brasileiros:** campos que aceitam vírgula como separador decimal.
- **Compartilhamento por WhatsApp:** mensagem preparada com data, hora, distância, litros e consumo médio em destaque. O envio é confirmado pelo próprio usuário.
- **Localização opcional:** com permissão do usuário, inclui latitude, longitude e link para visualizar a posição no Google Maps.
- **Compartilhar o aplicativo:** divulgue o link do PWA usando os recursos de compartilhamento disponíveis no dispositivo ou copiando o endereço.
- **Instalação como PWA:** experiência semelhante à de um aplicativo, com ícones próprios.
- **Uso offline:** após o armazenamento inicial dos arquivos, a calculadora pode funcionar sem conexão. Recursos externos, como WhatsApp e Google Maps, exigem internet.
- **Aviso de atualização:** permite ao usuário aceitar uma nova versão do aplicativo quando detectada pelo navegador.

## Como calcular

1. No abastecimento anterior, zere o **hodômetro parcial** do veículo ou anote a quilometragem do odômetro.
2. No abastecimento seguinte, informe a distância percorrida e a quantidade de litros abastecidos.
3. Clique em **Calcular consumo**.
4. Se desejar, informe um WhatsApp de destino, inclua a localização e compartilhe o resultado.

**Fórmula:**

```text
Consumo médio (km/L) = distância percorrida (km) / litros abastecidos (L)
```

**Exemplo:** 420,4 km ÷ 35,3 L = **11,91 km/L** (aproximadamente).

> **Atenção:** não é necessário zerar o odômetro total do veículo. Para uma medição mais consistente, utilize a distância entre abastecimentos e, preferencialmente, abasteça até um nível equivalente em ambos. O resultado é uma estimativa do consumo no período.

### Primeiro uso

Se você ainda não possui uma distância percorrida desde o abastecimento anterior, selecione **Primeiro uso**. Informe a quilometragem atual e envie esse registro ao seu WhatsApp para consultá-lo no próximo abastecimento. O aplicativo não calcula km/L nesse modo.

## Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| HTML5 | Estrutura e acessibilidade da interface |
| CSS3 | Identidade visual e layout responsivo |
| JavaScript | Cálculos, validações e compartilhamentos |
| Web App Manifest | Identificação e instalação do PWA |
| Service Worker / Cache API | Arquivos offline e controle de atualização |
| Geolocation API | Localização opcional, mediante permissão |
| GitHub Pages | Hospedagem estática do aplicativo |

## Estrutura do projeto

```text
CalculoKmLitros/
├── Images/
│   ├── logotipo.png
│   ├── icon-192.png
│   └── icon-512.png
├── Css/
│   └── style.css
├── Script/
│   └── script.js
├── index.html
├── manifest.json
├── service-worker.js
└── README.md
```

## Executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/AgostiniBr/CalculoKmLitros.git
   ```

2. Entre na pasta:

   ```bash
   cd CalculoKmLitros
   ```

3. Inicie um servidor local, por exemplo, com Python instalado:

   ```bash
   python -m http.server 8000
   ```

4. Abra `http://localhost:8000` no navegador.

O **Service Worker** exige HTTPS ou um contexto local seguro, como `localhost`. Abrir `index.html` diretamente pelo sistema de arquivos não permite testar corretamente todos os recursos do PWA.

## Privacidade

- Não há cadastro nem banco de dados de abastecimentos no aplicativo.
- Os valores informados são processados no navegador.
- A localização só é solicitada quando o usuário escolhe incluí-la e aciona a obtenção de localização.
- A mensagem do WhatsApp é preparada no dispositivo e o usuário confirma o envio.
- Compartilhar informações com WhatsApp ou abrir o Google Maps envolve os respectivos serviços externos.
- O navegador pode manter arquivos técnicos em cache para permitir o uso offline.

## Atualizações

A cada publicação que altere os arquivos do aplicativo, o identificador `CACHE_NAME` em `service-worker.js` deve ser atualizado. O navegador pode então detectar um novo Service Worker e oferecer a atualização ao usuário. A detecção depende do ciclo de vida e das políticas do navegador, não sendo necessariamente imediata.

## Autoria e colaboração

**Idealização, direção do projeto, implementação local, testes e publicação:** [AgostiniBr](https://github.com/AgostiniBr).

**Apoio ao desenvolvimento:** **Microsoft 365 Copilot (Hal)**, assistente de IA utilizado como parceiro de programação para discutir soluções, elaborar e revisar trechos de HTML, CSS e JavaScript, organizar a documentação e orientar a configuração do PWA e do GitHub Pages.

O projeto foi desenvolvido de forma colaborativa, com decisões e validações conduzidas pelo autor. O uso de IA é reconhecido aqui com transparência, sem atribuir à ferramenta autoria ou responsabilidade humana pelo projeto.

## Compartilhe

Se o aplicativo foi útil, compartilhe com outros motoristas. Uma ferramenta simples pode ajudar muita gente!

[**Experimentar o CalculoKmLitros**](https://agostinibr.github.io/CalculoKmLitros/)
