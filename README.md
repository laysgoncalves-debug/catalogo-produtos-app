# Catalogo de Produtos

Aplicativo mobile desenvolvido em React Native com Expo para a disciplina, contendo login, listagem de produtos e cadastro de novos itens.

## Funcionalidades

- Tela de login com campos de usuario e senha.
- Tela de lista com imagem, nome, descricao, categoria e valor dos itens.
- Tela de cadastro com campos de nome, descricao, valor, categoria e imagem por link.
- Validacao simples dos campos obrigatorios.
- Layout responsivo para dispositivos moveis.

## Tecnologias utilizadas

- React Native
- Expo
- JavaScript

## Como executar

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o projeto:

```bash
npm start
```

3. Abra no emulador Android, iOS ou no aplicativo Expo Go.

## Estrutura principal

```text
produto-mobile-app/
  App.js
  app.json
  package.json
  README.md
```

## Explicacao tecnica resumida

O aplicativo foi desenvolvido com componentes nativos do React Native. A navegacao entre as telas foi feita por meio de estado interno no componente principal, utilizando a variavel `screen`. Os produtos ficam armazenados em memoria com `useState`, permitindo listar os itens iniciais e adicionar novos produtos pelo formulario de cadastro.

Para a entrega, publique este projeto em um repositorio publico no GitHub e cole o link no forum da atividade.
