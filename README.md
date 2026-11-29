# Garagem Comparador

Projeto acadêmico em React Native + Expo. Busca veículos em uma API pública e permite comparar duas fichas técnicas.

## O que já funciona

- Busca por ano, marca e modelo.
- Consulta as versões disponíveis e as fichas técnicas na API FuelEconomy.gov.
- Exibe consumo urbano, rodoviário e combinado.
- Permite selecionar dois carros, inclusive de buscas diferentes, para comparação.
- Trata busca vazia, erro da API e estado de carregamento.

## Executar

Requer Node.js e o aplicativo Expo Go no celular ou um emulador Android/iOS.

```bash
npm install
npm start
```

No terminal do Expo, escaneie o QR code com o Expo Go. Para verificar o código:

```bash
npm run typecheck
npm run lint
```

No PowerShell do Windows com execução de scripts bloqueada, use `npm.cmd start`, `npm.cmd run typecheck` e `npm.cmd run lint`.

## Abrir no celular e no PC

O comando `npm start` detecta o IP da rede local e mostra um QR code para o Expo Go. Deixe o terminal aberto e conecte celular e computador à mesma rede Wi-Fi. No PC, abra o endereço `http://localhost:8081` (ou a porta informada pelo Expo). O projeto inclui as dependências do React Native Web.

Se o Expo disser que a porta 8081 já está em uso, feche a instância anterior com `Ctrl+C` ou use a nova porta exibida no terminal. Abrir o link `exp://...` no navegador do PC não abre uma página web; ele é para o Expo Go. Se o celular não alcançar o IP local, tente `npm.cmd run start:tunnel` e escaneie o novo QR code.

## Estrutura

```text
App.tsx                    Interface, busca e comparação
src/api/fuelEconomy.ts     Requisições, tipos e adaptação dos dados da API
app.json                   Configuração do Expo
```

## Fonte de dados e escopo

Usamos os [Web Services do FuelEconomy.gov](https://www.fueleconomy.gov/feg/ws/) (EPA, Estados Unidos). Os endpoints `/vehicle/menu/options` e `/vehicle/{id}` não exigem chave. As estimativas de consumo seguem o padrão americano: MPG (milhas por galão dos EUA) ou MPGe para elétricos. O catálogo reflete veículos do mercado americano; preço, disponibilidade e anúncios de compra não fazem parte dessa API.

A [API Ninjas Cars](https://api-ninjas.com/api/cars) foi considerada, mas o endpoint atual de fichas `/v2/cars` exige plano Premium. A camada `src/api` isola a fonte de dados para uma troca futura.

## Próximos incrementos

1. Autocompletar ano, marca e modelo pelos menus da API.
2. Adicionar detalhes e filtros por combustível e transmissão.
3. Salvar favoritos localmente.
4. Se a atividade pedir compra real, integrar uma fonte de anúncios e preços separada.
