# Garagem Expert

**Garagem Expert** é um aplicativo acadêmico desenvolvido em **React Native, Expo e TypeScript**. Ele consulta uma API pública de veículos, mostra as versões encontradas e permite comparar duas fichas técnicas. O projeto atende ao enunciado da atividade: consumir dados de uma API e exibi-los na tela de um app React Native + Expo.

## Funcionalidades

- Busca de carros por **ano, marca e modelo**.
- Consulta automática de `2024 Ford Mustang` ao abrir o app, para demonstrar versões diferentes de um mesmo modelo.
- Exibição de até **12 versões** por consulta, com consumo na cidade, na estrada e combinado.
- Comparação de **duas versões da consulta atual** por consumo, combustível, transmissão, número de cilindros e cilindrada.
- Limpeza da comparação ao iniciar uma nova consulta válida. As seleções anteriores não ficam misturadas com os novos resultados.
- Indicação visual dos carros selecionados, estado de carregamento e mensagens para campos inválidos, ausência de resultados e falhas da API.
- Interface em tons de rosa, disponível para Android, iOS e navegador por meio do React Native Web.

## Como usar

1. Abra o app. A busca inicial por **2024 Ford Mustang** é feita automaticamente.
2. Para outra consulta, preencha **Ano**, **Marca** e **Modelo** e toque em **Buscar carros**.
3. Toque em **Adicionar à comparação** em uma versão. Repita em uma segunda versão da mesma lista.
4. A tabela **Comparação** aparece abaixo dos resultados. Toque novamente em uma versão selecionada para removê-la.
5. Ao fazer uma nova busca válida, os resultados e a comparação anteriores são limpos imediatamente.

O campo de modelo exige o nome usado no catálogo da API. A busca inicial é um bom exemplo para testar a comparação, pois possui várias versões.

## Fonte dos dados

O app usa os [Web Services do FuelEconomy.gov](https://www.fueleconomy.gov/feg/ws/), mantidos pela EPA dos Estados Unidos. Não é necessária chave de API para os endpoints usados:

| Endpoint | Uso no projeto |
| --- | --- |
| `GET /ws/rest/vehicle/menu/options?year=...&make=...&model=...` | Obtém as versões disponíveis e seus IDs. |
| `GET /ws/rest/vehicle/{id}` | Obtém a ficha técnica de cada versão. |

As respostas são solicitadas em JSON. Alguns valores numéricos chegam como texto e são convertidos pela camada de API antes de chegar à interface. Os dados de consumo são mostrados em **MPG** (milhas por galão americano) ou **MPGe** para veículos elétricos.

**Escopo dos dados:** o catálogo representa o mercado dos EUA. Ele fornece especificações e consumo, mas **não contém preços, fotos, anúncios de venda ou disponibilidade no Brasil**. Portanto, o app é um comparador de características, e não uma loja de veículos.

A [API Ninjas Cars](https://api-ninjas.com/api/cars) foi considerada no início do projeto. A consulta de fichas no endpoint atual `/v2/cars` exige plano Premium; por isso, a primeira versão usa uma API pública sem chave. As chamadas estão isoladas em `src/api/fuelEconomy.ts` para facilitar uma troca futura.

## Tecnologias e estrutura

- **Expo SDK 58** para execução e desenvolvimento do aplicativo.
- **React Native** para a interface móvel.
- **TypeScript** para tipos e verificação estática.
- **React Native Web** para abrir a mesma interface no navegador.
- **Fetch API** para as requisições HTTP.

```text
.
├── App.tsx                    # Tela de busca, resultados e comparação
├── src/api/fuelEconomy.ts     # Cliente HTTP, tipos e adaptação dos dados
├── scripts/start-lan.js       # Detecta o IP local para o QR code do Expo
├── app.json                   # Nome e configuração do aplicativo
├── package.json               # Dependências e comandos
└── README.md                  # Documentação do projeto
```

## Instalação e execução

É preciso ter **Node.js**, **npm** e conexão com a internet. Para testar no celular, instale o **Expo Go** e conecte o celular e o computador à mesma rede Wi-Fi.

```bash
npm install
npm start
```

No **PowerShell do Windows**, se a execução de scripts estiver bloqueada, use:

```powershell
npm.cmd install
npm.cmd start
```

O terminal mostrará o QR code para abrir no Expo Go. No PC, abra `http://localhost:8081` no navegador, ou use a porta exibida pelo Expo caso a 8081 esteja ocupada. O endereço `exp://...` é destinado ao Expo Go, não ao navegador.

Se o celular não alcançar o endereço local, tente `npm.cmd run start:tunnel` e use o novo QR code. O Expo pode solicitar a instalação do pacote de túnel. Mantenha o terminal do servidor aberto enquanto usa o app.

### Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm start` | Inicia o Expo e anuncia o IP da rede local para o celular. |
| `npm run web` | Inicia a versão para navegador. |
| `npm run android` | Tenta abrir no emulador Android. |
| `npm run ios` | Tenta abrir no simulador iOS (requer macOS). |
| `npm run start:tunnel` | Inicia um túnel quando a conexão local não funciona. |
| `npm run typecheck` | Verifica os tipos TypeScript. |
| `npm run lint` | Verifica o código com ESLint. |

No PowerShell com scripts bloqueados, substitua `npm` por `npm.cmd` nesses comandos.

## Roteiro rápido de teste

1. Abra o app e confira a lista de versões do **2024 Ford Mustang**.
2. Selecione duas versões e confira a tabela de comparação.
3. Faça uma nova busca, por exemplo **2024 Toyota Camry**, e confira que a seleção e a tabela antigas desapareceram.
4. Tente buscar sem marca ou modelo para ver a validação.
5. Tente um modelo inexistente para ver a mensagem de lista vazia.

## Limitações e próximos passos

Atualmente, são carregadas apenas as **12 primeiras versões** de cada consulta. O app também não tem autocompletar para marca e modelo, favoritos ou histórico. Como evolução, é possível usar os menus da própria API para criar seletores, adicionar paginação e salvar comparações localmente. Se a atividade evoluir para compra real, será necessária uma fonte adicional de anúncios e preços.
