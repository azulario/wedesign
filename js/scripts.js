
// Menu Mobile
document.getElementById("hamburguer-icon").onclick = function() {
  document.getElementById("sliding-header-menu-outer").style.right = "0px";
}

document.getElementsByClassName("close-icon")[0].onclick = function() {
  document.getElementById("sliding-header-menu-outer").style.right = "-300px";
}

// About us Tab

var aboutUs = {
  "Missão": "Fazer com que cada cliente seja reconhecido como autoridade em seu segmento de atuação. Agregar valor ao negócio, potencializar o crescimento das operações e promover e estreitar o relacionamento do cliente com o seu público alvo, por meio da geração de conteúdo de relevância.",
  "Visão": "Ser reconhecida pelos clientes e pelo mercado como uma empresa parceira, inovadora e criativa, que oferece sempre os melhores produtos e soluções em Comunicação Empresarial Integrada.",
  "Valores": "<ul><li>Comprometimento</li><li>Inovação</li><li>Ética profissional</li><li>Superação dos resultados</li><li>Melhoria contínua</li></ul>"
};

var unselected_color = "#646872";
var selected_color = "#2A2D34";

var about_tabs = document.getElementsByClassName("single-tab");

for (var i = 0; i < about_tabs.length; i++) {
  about_tabs[i].onclick = function() {
    // Muda a cor do tab selecionado
    this.style.backgroundColor = selected_color;
    this.style.fontWeight = "bold";

    // Muda a cor dos tabs não selecionados
    for (var j = 0; j < about_tabs.length; j++) {
      if (about_tabs[j] != this) {
        about_tabs[j].style.backgroundColor = unselected_color;
        about_tabs[j].style.fontWeight = "normal";
      }
    }

    var selecionado = this.innerHTML;
    document.getElementById("box-text").innerHTML = aboutUs[selecionado];

  }
}


// Slider de serviços

var our_services = [
  {
    'title': 'Webdesign',
    'text': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent finibus tincidunt sem non sodales. Nunc et quam in magna vehicula sollicitudin. Aliquam erat volutpat. Maecenas dolor mi, aliquet ac quam aliquet, condimentum dictum nisi.'
  },

  {
    'title': 'Branding',
    'text': 'Praesent finibus tincidunt sem non sodales. Nunc et quam in magna vehicula sollicitudin. Aliquam erat volutpat. Maecenas dolor mi, aliquet ac quam aliquet, condimentum dictum nisi.'
  },

  {
    'title': 'Marketing Digital',
    'text': 'Nunc et quam in magna vehicula sollicitudin. Aliquam erat volutpat. Maecenas dolor mi, aliquet ac quam aliquet, condimentum dictum nisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent finibus.'
  }
  
];

var current_service_index = 0;

document.getElementById("service-previous").onclick = function() {
  if (current_service_index > 0) {
    current_service_index--;
  } else {
    current_service_index = our_services.length - 1;
  }

  document.getElementById("service-title").innerHTML = our_services[current_service_index]['title'];
  document.getElementById("service-text").innerHTML = our_services[current_service_index]['text'];

}

document.getElementById("service-next").onclick = function() {
  if (current_service_index < our_services.length - 1) {
    current_service_index++;
  } else {
    current_service_index = 0;
  }

  document.getElementById("service-title").innerHTML = our_services[current_service_index]['title'];
  document.getElementById("service-text").innerHTML = our_services[current_service_index]['text'];

}



// Data Footer

var ano_atual = new Date().getFullYear();
document.getElementById("current_year").innerHTML = ano_atual;


// Google Maps
function initMap() {
  // Coordenadas da Av. Paulista, 500 - São Paulo/SP
  var location = {lat: -23.5673, lng: -46.6450};
  
  var map = new google.maps.Map(document.getElementById('map'), {
    zoom: 15,
    center: location,
    styles: [
      {
        "featureType": "all",
        "elementType": "geometry.fill",
        "stylers": [
          {
            "weight": "2.00"
          }
        ]
      },
      {
        "featureType": "all",
        "elementType": "geometry.stroke",
        "stylers": [
          {
            "color": "#9c9c9c"
          }
        ]
      },
      {
        "featureType": "all",
        "elementType": "labels.text",
        "stylers": [
          {
            "visibility": "on"
          }
        ]
      },
      {
        "featureType": "landscape",
        "elementType": "all",
        "stylers": [
          {
            "color": "#f2f2f2"
          }
        ]
      },
      {
        "featureType": "landscape",
        "elementType": "geometry.fill",
        "stylers": [
          {
            "color": "#ffffff"
          }
        ]
      },
      {
        "featureType": "landscape.man_made",
        "elementType": "geometry.fill",
        "stylers": [
          {
            "color": "#ffffff"
          }
        ]
      },
      {
        "featureType": "poi",
        "elementType": "all",
        "stylers": [
          {
            "visibility": "off"
          }
        ]
      },
      {
        "featureType": "road",
        "elementType": "all",
        "stylers": [
          {
            "saturation": -100
          },
          {
            "lightness": 45
          }
        ]
      },
      {
        "featureType": "road",
        "elementType": "geometry.fill",
        "stylers": [
          {
            "color": "#eeeeee"
          }
        ]
      },
      {
        "featureType": "road",
        "elementType": "labels.text.fill",
        "stylers": [
          {
            "color": "#7b7b7b"
          }
        ]
      },
      {
        "featureType": "road",
        "elementType": "labels.text.stroke",
        "stylers": [
          {
            "color": "#ffffff"
          }
        ]
      },
      {
        "featureType": "road.highway",
        "elementType": "all",
        "stylers": [
          {
            "visibility": "simplified"
          }
        ]
      },
      {
        "featureType": "road.arterial",
        "elementType": "labels.icon",
        "stylers": [
          {
            "visibility": "off"
          }
        ]
      },
      {
        "featureType": "transit",
        "elementType": "all",
        "stylers": [
          {
            "visibility": "off"
          }
        ]
      },
      {
        "featureType": "water",
        "elementType": "all",
        "stylers": [
          {
            "color": "#46bcec"
          },
          {
            "visibility": "on"
          }
        ]
      },
      {
        "featureType": "water",
        "elementType": "geometry.fill",
        "stylers": [
          {
            "color": "#c8d7d4"
          }
        ]
      },
      {
        "featureType": "water",
        "elementType": "labels.text.fill",
        "stylers": [
          {
            "color": "#070707"
          }
        ]
      },
      {
        "featureType": "water",
        "elementType": "labels.text.stroke",
        "stylers": [
          {
            "color": "#ffffff"
          }
        ]
      }
    ]
  });
  
  // Marcador personalizado
  var marker = new google.maps.Marker({
    position: location,
    map: map,
    title: 'WeDesign - Av. Paulista, 500',
    icon: {
      url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="8" fill="#2A2D34"/>
          <circle cx="20" cy="20" r="4" fill="#ffffff"/>
        </svg>
      `),
      scaledSize: new google.maps.Size(40, 40),
      anchor: new google.maps.Point(20, 20)
    }
  });
  
  // Info window
  var infoWindow = new google.maps.InfoWindow({
    content: '<div style="color: #2A2D34; font-family: Poppins, sans-serif;"><strong>WeDesign</strong><br>Av. Paulista, 500<br>São Paulo/SP</div>'
  });
  
  marker.addListener('click', function() {
    infoWindow.open(map, marker);
  });
}


  
   


   