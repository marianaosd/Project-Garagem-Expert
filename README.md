# Garagem Expert

**Garagem Expert** é um aplicativo acadêmico em React Native, Expo e TypeScript para consultar e comparar fichas técnicas de veículos. O projeto foi desenvolvido em duas atividades.

## Atividades e branches

| Branch | Conteúdo |
| --- | --- |
| [`atividade-1`](https://github.com/marianaosd/Project-Garagem-Expert/tree/atividade-1) | Primeira entrega, com busca de veículos na API FuelEconomy.gov, exibição de versões e comparação de duas fichas. |
| [`atividade-2`](https://github.com/marianaosd/Project-Garagem-Expert/tree/atividade-2) | Segunda entrega, com navegação pelo Expo Router, interface em React Native Paper e favoritos persistidos em AsyncStorage. |
| [`main`](https://github.com/marianaosd/Project-Garagem-Expert/tree/main) | Versão atual do app, com a atividade 2 integrada e as melhorias de navegação. |

As instruções abaixo descrevem a versão atual. A primeira entrega tem seu próprio README na branch `atividade-1`.

## Requisitos da atividade 2

| Requisito | Implementação |
| --- | --- |
| Consumir uma API e exibir os dados | Busca de veículos no FuelEconomy.gov e exibição de versões e fichas técnicas. |
| Navegação entre telas/componentes | Expo Router com abas **Explorar** e **Favoritos** e uma tela de **Ficha técnica** em pilha. |
| React Native Paper | Tema rosa e componentes como `Card`, `TextInput`, `Button`, `Chip`, `IconButton` e `ActivityIndicator`. |
| Armazenamento local com AsyncStorage | Lista de veículos favoritos, recuperada ao reabrir o app. |

## Funcionalidades e fluxo

### Explorar

- A abertura inicia uma busca de exemplo por **2024 Ford Mustang**.
- É possível consultar por ano, marca e modelo. O app valida campos obrigatórios e ano a partir de 1984.
- A lista mostra até **12 versões** por consulta, com consumo urbano, rodoviário e combinado.
- Duas versões da consulta atual podem ser selecionadas para uma comparação lado a lado. Uma nova consulta válida limpa a comparação, mas **não apaga os favoritos**.
- O botão **Ver detalhes** abre a ficha técnica da versão. O coração adiciona ou remove o carro dos favoritos.
- Há mensagens para carregamento, erros da API, campos inválidos e buscas sem resultados.

### Ficha técnica

A tela de detalhes busca o veículo pelo ID e apresenta consumo, combustível, transmissão, cilindros e cilindrada. Também permite salvar ou remover o carro dos favoritos. Se a API falhar e o carro já estiver salvo, a ficha armazenada localmente continua disponível.

### Favoritos

A aba **Favoritos** lista os carros marcados, permite abrir a ficha e remover itens. Os dados são salvos em uma chave local do AsyncStorage (`@garagem-expert:favorites:v1`) como JSON e carregados novamente quando o app inicia. Nenhuma conta ou login é necessário.

## Navegação

O [Expo Router](https://docs.expo.dev/router/introduction/) organiza as telas por arquivos:

```text
Explorar (aba) ── Ver detalhes ──> Ficha técnica (pilha)
      │                                 │
      └──── aba Favoritos <────────────┘
                 │
                 └── Ver detalhes ──> Ficha técnica
```

As abas **Explorar** e **Favoritos** usam uma lupa e um coração. Na barra superior, a marca rosa **Garagem Expert** leva à tela Explorar e o título em preto identifica a página atual. A ficha técnica é aberta sobre a aba de origem. O botão **Voltar** retorna à tela anterior e, ao abrir a ficha por um link direto, **Explorar carros** leva à busca. O `PaperProvider` e o contexto de favoritos ficam na raiz das rotas para compartilhar tema e dados.

## Fonte de dados

O app usa os [Web Services do FuelEconomy.gov](https://www.fueleconomy.gov/feg/ws/) (EPA, Estados Unidos), sem chave de API:

| Endpoint | Função |
| --- | --- |
| `GET /ws/rest/vehicle/menu/options?year=...&make=...&model=...` | Obtém versões e IDs. |
| `GET /ws/rest/vehicle/{id}` | Obtém a ficha de uma versão. |

As respostas são solicitadas em JSON. A camada `src/api/fuelEconomy.ts` converte os valores numéricos que chegam como texto para números, trata falhas HTTP e entrega um tipo `Vehicle` usado pelas telas. O consumo é apresentado em **MPG** (milhas por galão americano) ou **MPGe** para elétricos.

O catálogo é do mercado americano e **não oferece preços, anúncios, fotos nem disponibilidade no Brasil**. Garagem Expert compara características técnicas; não realiza compra ou venda. A API Ninjas Cars foi considerada na primeira atividade, mas seu endpoint atual de fichas exige um plano Premium.

## Tecnologias

- Expo SDK 58, React Native e TypeScript.
- [Expo Router](https://docs.expo.dev/router/installation/) para navegação por arquivos.
- [React Native Paper](https://oss.callstack.com/react-native-paper/docs/guides/getting-started) para componentes e tema Material Design 3.
- [AsyncStorage](https://docs.expo.dev/versions/v58.0.0/sdk/async-storage/) para armazenamento local dos favoritos.
- React Native Web para executar a mesma aplicação no navegador.
- React Native SVG para os ícones da navegação e das ações de busca e favoritos.

## Estrutura do projeto

```text
src/
├── api/fuelEconomy.ts           # Requisições, tipos e adaptação da API
├── app/
│   ├── _layout.tsx              # PaperProvider, contexto e navegação em pilha
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Abas Explorar e Favoritos
│   │   ├── index.tsx            # Busca, resultados e comparação
│   │   └── favorites.tsx        # Lista persistida de favoritos
│   └── vehicle/[id].tsx         # Ficha técnica por ID
├── components/
│   ├── AppHeader.tsx            # Marca e título da página na barra superior
│   ├── AppIcons.tsx             # Lupa e coração vetoriais
│   ├── ComparisonCard.tsx       # Comparação de duas versões
│   ├── NavigationButton.tsx     # Botões com links do Expo Router
│   └── VehicleCard.tsx          # Cartão reutilizado nas duas abas
├── context/FavoritesContext.tsx # Leitura e escrita no AsyncStorage
├── theme.ts                     # Tema rosa do React Native Paper
└── utils/format.ts              # Formatação de valores e unidades
scripts/start-lan.js             # Detecta o IP da rede local para o Expo Go
app.json                         # Configuração do Expo Router e do app
```

## Instalação e execução

Tenha Node.js, npm e conexão com a internet. Para testar no celular, instale o **Expo Go** e conecte celular e computador à mesma rede Wi-Fi.

```bash
npm install
npm start
```

No PowerShell do Windows com execução de scripts bloqueada, use `npm.cmd install` e `npm.cmd start`. O terminal exibirá um QR code para abrir no Expo Go. No PC, abra `http://localhost:8081` ou a porta informada pelo Expo. O endereço `exp://...` é para o Expo Go; para testar apenas no navegador, use `npm.cmd run web`.

Se a rede local impedir o acesso pelo celular, tente `npm.cmd run start:tunnel` e leia o novo QR code. O Expo pode solicitar a instalação do pacote de túnel.

### Comandos

| Comando | Uso |
| --- | --- |
| `npm start` | Inicia o Expo e anuncia o IP da rede local. |
| `npm run web` | Abre a versão web. |
| `npm run android` | Inicia no emulador Android, se estiver configurado. |
| `npm run ios` | Inicia no simulador iOS em macOS. |
| `npm run start:tunnel` | Tenta acessar o app por túnel. |
| `npm run typecheck` | Verifica os tipos TypeScript. |
| `npm run lint` | Verifica o código com ESLint. |

No PowerShell com scripts bloqueados, substitua `npm` por `npm.cmd`.

## Roteiro de demonstração

1. Abra o app e observe a busca inicial de **2024 Ford Mustang**.
2. Selecione duas versões e mostre a comparação.
3. Abra **Ver detalhes** e volte para Explorar.
4. Toque no coração de um carro e abra a aba **Favoritos**.
5. Feche e reabra o app: o carro deve continuar em Favoritos.
6. Faça outra busca e mostre que a comparação anterior foi limpa, enquanto o favorito continua salvo.

## Limitações e possíveis evoluções

A busca exige o nome do modelo como aparece na API e mostra apenas as 12 primeiras versões. O próximo incremento pode usar os menus da API para seletores de ano, marca e modelo, adicionar paginação e permitir comparações entre consultas diferentes. Para uma experiência de compra real, será necessária outra fonte de anúncios e preços.
