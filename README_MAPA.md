# Configuração do Mapa no Footer

## Como obter e configurar a API Key do Google Maps

### 1. Obter API Key do Google Maps

1. Vá para o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API do Google Maps JavaScript
4. Crie uma nova API Key em "Credenciais"
5. Configure as restrições de domínio para sua segurança

### 2. Configurar a API Key no projeto

No arquivo `index.html`, substitua `YOUR_API_KEY` pela sua chave real:

```html
<script async defer src="https://maps.googleapis.com/maps/api/js?key=SUA_API_KEY_AQUI&callback=initMap"></script>
```

### 3. Localização do Mapa

O mapa está configurado para mostrar a localização:
- **Endereço**: Av. Paulista, 500 - São Paulo/SP
- **Coordenadas**: -23.5673, -46.6450

### 4. Personalização

Para alterar a localização do mapa, edite o arquivo `js/scripts.js` na função `initMap()`:

```javascript
// Altere as coordenadas aqui
var location = {lat: -23.5673, lng: -46.6450};

// Altere o título do marcador aqui
title: 'WeDesign - Av. Paulista, 500'

// Altere o conteúdo da janela de informações aqui
content: '<div><strong>WeDesign</strong><br>Av. Paulista, 500<br>São Paulo/SP</div>'
```

### 5. Estilos do Mapa

Os estilos do mapa podem ser personalizados no arquivo `css/_footer.scss` na seção `.como-chegar #map`.

### 6. Fallback sem API Key

Caso não configure a API Key, o mapa ainda aparecerá com os estilos básicos definidos no CSS, mas não terá funcionalidade interativa.

## Características implementadas

✅ Mapa interativo do Google Maps  
✅ Marcador personalizado na localização da empresa  
✅ Janela de informações com detalhes da empresa  
✅ Estilos personalizados que combinam com o design do site  
✅ Design responsivo para mobile e desktop  
✅ Efeitos hover para melhor experiência do usuário  

## Teste Local

Para testar localmente:
1. Configure a API Key
2. Abra o arquivo `index.html` em um navegador
3. Role até o footer para ver o mapa funcionando