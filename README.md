# WeDesign - Website Corporativo

## 📋 Sobre o Projeto

Este é um projeto de um website corporativo para uma empresa fictícia de web design chamada **WeDesign**. O projeto foi desenvolvido como exercício prático para aplicação de conhecimentos adquiridos em aulas de manipulação do DOM com JavaScript, design responsivo e desenvolvimento web front-end.

## 🎯 Objetivo

O principal objetivo deste projeto é demonstrar e praticar:
- Manipulação do DOM com JavaScript vanilla
- Design responsivo usando CSS/SCSS
- Interatividade e experiência do usuário
- Estruturação de código limpo e organizado
- Integração de APIs externas (Google Maps)

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5**: Estruturação semântica do conteúdo
- **CSS3/SCSS**: Estilização e design responsivo
- **JavaScript (Vanilla)**: Manipulação do DOM e interatividade
- **Foundation CSS**: Framework CSS para layout responsivo
- **Google Fonts**: Tipografia (Poppins)

### APIs e Serviços
- **Google Maps JavaScript API**: Mapa interativo no footer
- **PostMail**: Serviço de envio de formulários de contato

### Ferramentas de Desenvolvimento
- **Sass**: Pré-processador CSS para melhor organização
- **Git**: Controle de versão

## 📁 Estrutura do Projeto

```
wedesign/
├── index.html                 # Página principal
├── css/                       # Arquivos de estilo
│   ├── style.scss            # Arquivo principal SCSS
│   ├── style.css             # CSS compilado
│   ├── _variables.scss       # Variáveis do projeto
│   ├── _mixins.scss         # Mixins reutilizáveis
│   ├── _general.scss        # Estilos gerais
│   ├── _header.scss         # Estilos do cabeçalho
│   ├── _homepage.scss       # Estilos da página inicial
│   ├── _footer.scss         # Estilos do rodapé
│   ├── _contact.scss        # Estilos do formulário de contato
│   ├── _projects.scss       # Estilos da seção de projetos
│   ├── _tab_box.scss        # Estilos das abas
│   └── _media_queries.scss  # Media queries responsivas
├── js/                       # Scripts JavaScript
│   ├── scripts.js           # Script principal
│   └── foundation/          # Scripts do Foundation
├── img/                     # Imagens do projeto
│   ├── social-icons/        # Ícones das redes sociais
│   └── menu/               # Ícones do menu mobile
└── README.md               # Este arquivo
```

## ⚡ Funcionalidades Implementadas

### 1. Menu Mobile Responsivo
- Menu hambúrguer para dispositivos móveis
- Animação de abertura/fechamento
- JavaScript para controle de visibilidade

### 2. Sistema de Abas Interativas
- Seção "Sobre Nós" com abas (Missão, Visão, Valores)
- Troca dinâmica de conteúdo via JavaScript
- Mudança visual do estado ativo/inativo

### 3. Slider de Serviços
- Navegação por setas (anterior/próximo)
- Conteúdo dinâmico carregado via JavaScript
- Loop infinito entre os serviços

### 4. Mapa Interativo
- Integração com Google Maps API
- Localização da empresa fictícia
- Marcador personalizado
- Janela de informações (InfoWindow)
- Estilos customizados do mapa

### 5. Formulário de Contato
- Validação básica
- Integração com serviço PostMail
- Feedback visual para o usuário

### 6. Design Responsivo
- Layout adaptável para mobile, tablet e desktop
- Media queries organizadas por breakpoints
- Grid system do Foundation

## 🛠️ Manipulação do DOM - Conceitos Aplicados

### Event Listeners
```javascript
// Menu mobile
document.getElementById("hamburguer-icon").onclick = function() {
  document.getElementById("sliding-header-menu-outer").style.right = "0px";
}
```

### Manipulação de Elementos
```javascript
// Mudança dinâmica de conteúdo
document.getElementById("box-text").innerHTML = aboutUs[selecionado];
```

### Loops e Arrays
```javascript
// Iteração sobre elementos
for (var i = 0; i < about_tabs.length; i++) {
  about_tabs[i].onclick = function() {
    // Lógica do clique
  }
}
```

### Objetos JavaScript
```javascript
// Estrutura de dados para conteúdo dinâmico
var aboutUs = {
  "Missão": "Conteúdo da missão...",
  "Visão": "Conteúdo da visão...",
  "Valores": "Conteúdo dos valores..."
};
```

## 🎨 Conceitos de CSS/SCSS Aplicados

### Variáveis SCSS
- Cores padronizadas do projeto
- Facilidade de manutenção

### Mixins
- Código reutilizável
- Padrões de estilo consistentes

### Media Queries
- Design responsivo
- Breakpoints organizados

### Flexbox/Grid
- Layout moderno e flexível
- Alinhamento de elementos

## 📱 Responsividade

O projeto foi desenvolvido seguindo a filosofia **mobile-first** com os seguintes breakpoints:

- **Small**: até 640px (Mobile)
- **Medium**: 641px - 1023px (Tablet)
- **Large**: 1024px - 1440px (Desktop)
- **Extra Large**: acima de 1441px (Telas grandes)

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Navegador web moderno
- Sass (para compilar SCSS)
- Servidor local (recomendado)

### Instalação
1. Clone ou baixe o projeto
2. Compile o SCSS (se necessário):
   ```bash
   sass css/style.scss css/style.css
   ```
3. Configure a API Key do Google Maps no `index.html`
4. Abra o `index.html` em um navegador ou servidor local

## 🔧 Configurações Necessárias

### Google Maps API
1. Obtenha uma API Key no [Google Cloud Console](https://console.cloud.google.com/)
2. Substitua `YOUR_API_KEY` no arquivo `index.html`
3. Ative a API JavaScript do Google Maps

### Formulário de Contato
O formulário já está configurado com PostMail, mas você pode:
1. Criar sua própria conta no PostMail
2. Substituir o `access_token` no formulário

## 📚 Conceitos de Aprendizado Demonstrados

### JavaScript DOM
- ✅ `getElementById()` e `getElementsByClassName()`
- ✅ Event listeners (`onclick`, `addEventListener`)
- ✅ Manipulação de propriedades (`innerHTML`, `style`)
- ✅ Loops (`for`, `while`)
- ✅ Condicionais (`if/else`)
- ✅ Objetos e arrays
- ✅ Funções personalizadas

### CSS/SCSS
- ✅ Seletores avançados
- ✅ Pseudo-classes (`:hover`, `:active`)
- ✅ Flexbox e Grid
- ✅ Animações e transições
- ✅ Media queries
- ✅ Variáveis e mixins SCSS

### HTML Semântico
- ✅ Estrutura semântica (`header`, `footer`, `section`)
- ✅ Acessibilidade básica
- ✅ SEO-friendly
- ✅ Formulários estruturados

## 🎓 Aprendizados Obtidos

Este projeto permitiu aplicar na prática:
- Organização de código JavaScript modular
- Manipulação eficiente do DOM
- Design responsivo com SCSS
- Integração de APIs externas
- Estruturação de projetos web
- Boas práticas de desenvolvimento front-end

## 📄 Licença

Este é um projeto educacional para fins de aprendizado. Sinta-se livre para usar como referência ou base para seus próprios projetos.

---

**Desenvolvido como projeto educacional para prática de manipulação do DOM com JavaScript** 🚀