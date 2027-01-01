// The words. Edit freely: the game reads whatever is here.
// "# English topic | Spanish topic" opens a topic. Under it, one word per line: English | Spanish.
// A good word is one that everybody knows and that looks a bit like others in its topic,
// so that a vague clue could be true of several. The Spanish is for Spain and may be a different thing.
const WORDS = `
# Food and drink | Comida y bebida
Paella | Paella
Omelette | Tortilla de patatas
Ice cream | Helado
Sushi | Sushi
Popcorn | Palomitas
Garlic | Ajo
Watermelon | Sandía
Chocolate | Chocolate
Black coffee | Café solo
Champagne | Cava
Hamburger | Hamburguesa
Honey | Miel
Soup | Sopa
Cheese | Queso
Fried egg | Huevo frito
Lemon | Limón
Chewing gum | Chicle
Olives | Aceitunas
Birthday cake | Tarta de cumpleaños
Toast | Tostada
Spaghetti | Espaguetis
Beer | Cerveza
Banana | Plátano
Chilli | Guindilla
Pancakes | Churros
Onion | Cebolla
Oysters | Ostras
Yoghurt | Yogur
# Animals | Animales
Penguin | Pingüino
Octopus | Pulpo
Giraffe | Jirafa
Mosquito | Mosquito
Owl | Búho
Snail | Caracol
Shark | Tiburón
Hamster | Hámster
Camel | Camello
Parrot | Loro
Bat | Murciélago
Bee | Abeja
Crocodile | Cocodrilo
Hedgehog | Erizo
Goldfish | Pez de colores
Horse | Caballo
Jellyfish | Medusa
Pigeon | Paloma
Wolf | Lobo
Sloth | Perezoso
Kangaroo | Canguro
Frog | Rana
Flamingo | Flamenco
Cockroach | Cucaracha
Elephant | Elefante
Cat | Gato
Peacock | Pavo real
Turtle | Tortuga
# Places | Lugares
Airport | Aeropuerto
Library | Biblioteca
Dentist’s waiting room | Sala de espera del dentista
Beach | Playa
Lift | Ascensor
Cemetery | Cementerio
Supermarket | Supermercado
Cinema | Cine
Casino | Casino
Lighthouse | Faro
Hairdresser’s | Peluquería
Zoo | Zoo
Motorway services | Área de servicio
Museum | Museo
Gym | Gimnasio
Campsite | Camping
Prison | Cárcel
Roof terrace | Azotea
Desert | Desierto
Football stadium | Estadio de fútbol
Castle | Castillo
Swimming pool | Piscina
Cruise ship | Crucero
Farm | Granja
Underground station | Estación de metro
Theatre | Teatro
Volcano | Volcán
School playground | Patio del colegio
# Around the house | Por casa
Fridge | Nevera
Mirror | Espejo
Umbrella | Paraguas
Remote control | Mando a distancia
Toothbrush | Cepillo de dientes
Washing machine | Lavadora
Candle | Vela
Pillow | Almohada
Corkscrew | Sacacorchos
Scissors | Tijeras
Doorbell | Timbre
Curtain | Cortina
Hairdryer | Secador de pelo
Alarm clock | Despertador
Ladder | Escalera de mano
Toilet paper | Papel higiénico
Iron | Plancha
Plug | Enchufe
Rocking chair | Mecedora
Microwave | Microondas
Broom | Escoba
Fridge magnet | Imán de nevera
Sofa | Sofá
Sponge | Estropajo
Plant pot | Maceta
Frying pan | Sartén
Key ring | Llavero
Bathtub | Bañera
# Jobs | Trabajos
Astronaut | Astronauta
Waiter | Camarero
Firefighter | Bombero
Surgeon | Cirujano
Taxi driver | Taxista
Magician | Mago
Judge | Juez
Postman | Cartero
Plumber | Fontanero
Football referee | Árbitro de fútbol
Detective | Detective
Gardener | Jardinero
Pilot | Piloto de avión
Teacher | Maestro
Butcher | Carnicero
Lifeguard | Socorrista
Spy | Espía
Baker | Panadero
Vet | Veterinario
Tattoo artist | Tatuador
Fisherman | Pescador
Clown | Payaso
Politician | Político
Weather presenter | Presentador del tiempo
Estate agent | Agente inmobiliario
Night guard | Vigilante nocturno
Interpreter | Intérprete
Beekeeper | Apicultor
# Free time | Tiempo libre
Chess | Ajedrez
Karaoke | Karaoke
Yoga | Yoga
Fishing | Pesca
Skiing | Esquí
Crossword | Crucigrama
Knitting | Hacer punto
Bowling | Bolos
Scuba diving | Buceo
Camping | Acampada
Hide and seek | El escondite
Salsa dancing | Bailar salsa
Jigsaw puzzle | Puzle
Marathon | Maratón
Golf | Golf
Surfing | Surf
Birdwatching | Observar pájaros
Poker | Póquer
Parachuting | Paracaidismo
Pottery | Cerámica
Video games | Videojuegos
Gardening | Jardinería
Siesta | Siesta
Hiking | Senderismo
Boxing | Boxeo
Bingo | Bingo
Playing the drums | Tocar la batería
Table tennis | Ping-pong
# Things you wear or carry | Lo que llevas encima
Sunglasses | Gafas de sol
Backpack | Mochila
Passport | Pasaporte
Wedding ring | Anillo de boda
Bikini | Biquini
High heels | Tacones
Tie | Corbata
Pyjamas | Pijama
Wristwatch | Reloj de pulsera
Headphones | Auriculares
Scarf | Bufanda
Wallet | Cartera
Flip-flops | Chanclas
Lipstick | Pintalabios
Motorbike helmet | Casco de moto
Tattoo | Tatuaje
Suitcase | Maleta
Gloves | Guantes
Perfume | Perfume
Apron | Delantal
Wig | Peluca
Contact lenses | Lentillas
Raincoat | Chubasquero
Woolly hat | Gorro de lana
Phone charger | Cargador del móvil
Earrings | Pendientes
Plaster | Tirita
Belt | Cinturón
# Big days and bad days | Días buenos y días malos
Wedding | Boda
First date | Primera cita
Job interview | Entrevista de trabajo
Moving house | Mudanza
New Year’s Eve | Nochevieja
Power cut | Apagón
Hangover | Resaca
Driving test | Examen de conducir
Birthday | Cumpleaños
Flat tyre | Pinchazo
Funeral | Funeral
Blind date | Cita a ciegas
Honeymoon | Luna de miel
Traffic jam | Atasco
School play | Función del colegio
First day at work | Primer día de trabajo
Camping in the rain | Acampar con lluvia
Family reunion | Comida familiar
Missed flight | Perder un vuelo
Surprise party | Fiesta sorpresa
Exam results | Notas de un examen
Winning the lottery | Ganar la lotería
Haircut gone wrong | Mal corte de pelo
Black Friday | Rebajas
Carnival | Carnaval
Toothache | Dolor de muelas
Retirement | Jubilación
Going viral | Hacerse viral
# Famous characters | Personajes famosos
Dracula | Drácula
Cleopatra | Cleopatra
Father Christmas | Papá Noel
Sherlock Holmes | Sherlock Holmes
Napoleon | Napoleón
Cinderella | Cenicienta
Albert Einstein | Albert Einstein
Robin Hood | Robin Hood
The Tooth Fairy | El Ratoncito Pérez
Don Quixote | Don Quijote
Julius Caesar | Julio César
Little Red Riding Hood | Caperucita Roja
Mozart | Mozart
Frankenstein’s monster | El monstruo de Frankenstein
Leonardo da Vinci | Leonardo da Vinci
Pinocchio | Pinocho
Zeus | Zeus
Christopher Columbus | Cristóbal Colón
The Invisible Man | El Hombre Invisible
Shakespeare | Shakespeare
Snow White | Blancanieves
Genghis Khan | Gengis Kan
The Big Bad Wolf | El Lobo Feroz
Tutankhamun | Tutankamón
Romeo | Romeo
Joan of Arc | Juana de Arco
Medusa | Medusa
Van Gogh | Van Gogh
`;
