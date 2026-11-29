// Textos, precios, peinados y banderas. Para cambiar un precio o una traducción, basta con editar este archivo.
const SALON = 'TU SALÓN';

// FOTOS. Las de ahora son provisionales (banco gratuito Pexels, ver docs/fotos.md).
// Para poner una tuya: guárdala en la carpeta fotos/ y cambia la línea entera, por ejemplo
//   bob: 'fotos/bob.jpg',
// Así desaparece también la etiqueta «foto orientativa».
// Si un peinado no tiene foto, o no carga, se muestra el dibujo.
// El segundo dato de stock() es el encuadre (horizontal y vertical).
const stock = (id, pos, width = 600) => ({ src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`, pos, stock: true });
const PHOTOS = {
  portada: stock(3065171, '50% 15%', 1000), // foto grande del inicio y de la pantalla de idiomas
  bob: stock(16317571, '50% 70%'),
  ondas: stock(13543276, '50% 30%'),
  balayage: stock(973401, '68% 50%'),
  airtouch: stock(7440131, '50% 70%'),
  color: stock(11950733, '50% 20%'),
  rizos: stock(6101917, '64% 50%'),
  queratina: stock(3738359, '50% 45%'),
  hombre: stock(12706272, '52% 50%'),
};
const LOOK_IDS = ['bob','ondas','balayage','airtouch','color','rizos','queratina','hombre'];

// Horarios de ejemplo: falta conectar con la agenda real
const SLOTS = ['10:00','11:00','12:30','16:00','17:00','18:30'];

const T = {
 es: { install:'Instalar la app', installSub:'Tenla en la pantalla de inicio de tu móvil', close:'Cerrar', iosSteps:['Abre esta página en Safari','Toca «Compartir» (si no lo ves, toca antes «···»)','Elige «Añadir a pantalla de inicio»','Toca «Añadir»'], androidSteps:['Abre esta página en Chrome','Toca el menú «⋮»','Elige «Instalar aplicación» o «Añadir a pantalla de inicio»','Confirma con «Instalar»'], stockNote:'Foto orientativa', total:'Total', addr:'[Tu dirección] · [Tu teléfono / WhatsApp]', hrs:'[Tu horario]', hero:'Tu pelo, a tu manera', sub:'Elige tu look y reserva en un minuto', book:'Reservar cita', popular:'Looks populares', all:'Ver todos', where:'Dónde estamos', catalogTitle:'¿Qué quieres hacerte?', servicesTitle:'Servicios y precios', dateTitle:'Elige día y hora', hour:'Horas libres', example:'Horarios de ejemplo', confirmTitle:'Confirma tu cita', name:'Tu nombre', phone:'Tu teléfono', confirmBtn:'Confirmar reserva', done:'Resumen de tu cita', demo:'Es un boceto: todavía no se envía nada.', mine:'Mis citas', none:'Todavía no tienes citas', next:'Continuar', chosen:'Elegidos', from:'desde', navHome:'Inicio', navCatalog:'Catálogo', navServices:'Servicios', f:['Todos','Corte','Color','Peinado y forma'],
  g:{style:'Peinado',cut:'Corte',color:'Color',perm:'Permanente',high:'Mechas y balayage',treat:'Tratamientos'}, gn:{color:'Raíces y todo el cabello incluyen peinado',high:'Mechas o balayage incluyen matiz'},
  s:{'st-s':'Pelo corto','st-m':'Media melena','st-l':'Largo o con extensiones','st-p':'Peinado + plancha','cut-w':'Corte mujer','cut-m':'Corte hombre','col-r':'Tinte de raíces','col-all':'Tinte completo','col-cut':'Tinte + corte','perm':'Permanente','hl-s':'Mechas, pelo corto','hl-m':'Mechas, media melena','hl-l':'Mechas, pelo largo','air':'AirTouch','ker':'Queratina'},
  k:['Corte bob','Ondas suaves','Balayage','Rubio AirTouch','Color intenso','Rizos','Liso queratina','Corte hombre'] },
 ru: { install:'Установить приложение', installSub:'Значок на главном экране телефона', close:'Закрыть', iosSteps:['Откройте эту страницу в Safari','Нажмите «Поделиться» (если не видно, сначала «···»)','Выберите «На экран “Домой”»','Нажмите «Добавить»'], androidSteps:['Откройте эту страницу в Chrome','Нажмите меню «⋮»','Выберите «Установить приложение» или «Добавить на главный экран»','Подтвердите: «Установить»'], stockNote:'Фото для примера', total:'Итого', addr:'[Ваш адрес] · [Телефон / WhatsApp]', hrs:'[Часы работы]', hero:'Ваши волосы — ваш стиль', sub:'Выберите образ и запишитесь за минуту', book:'Записаться', popular:'Популярные образы', all:'Все', where:'Где мы', catalogTitle:'Что хотите сделать?', servicesTitle:'Услуги и цены', dateTitle:'Выберите день и время', hour:'Свободное время', example:'Время указано для примера', confirmTitle:'Подтвердите запись', name:'Ваше имя', phone:'Ваш телефон', confirmBtn:'Подтвердить', done:'Ваша запись (макет)', demo:'Это макет: ничего не отправляется.', mine:'Мои записи', none:'У вас пока нет записей', next:'Далее', chosen:'Выбрано', from:'от', navHome:'Главная', navCatalog:'Образы', navServices:'Услуги', f:['Все','Стрижка','Цвет','Укладка и форма'],
  g:{style:'Укладка',cut:'Стрижка',color:'Окрашивание',perm:'Химия',high:'Мелирование и балаяж',treat:'Уход'}, gn:{color:'Корни и все волосы — с укладкой',high:'Мелирование или балаяж с тонированием'},
  s:{'st-s':'Короткие волосы','st-m':'Средняя длина','st-l':'Длинные или нарощенные','st-p':'Укладка + утюжок','cut-w':'Женская стрижка','cut-m':'Мужская стрижка','col-r':'Покраска корней','col-all':'Покраска всех волос','col-cut':'Покраска + стрижка','perm':'Химическая завивка','hl-s':'Мелирование, короткие','hl-m':'Мелирование, средние','hl-l':'Мелирование, длинные','air':'AirTouch','ker':'Кератин'},
  k:['Боб','Мягкие волны','Балаяж','Блонд AirTouch','Яркий цвет','Кудри','Гладкость кератин','Мужская стрижка'] },
 en: { install:'Install the app', installSub:'Keep it on your phone’s home screen', close:'Close', iosSteps:['Open this page in Safari','Tap “Share” (if you don’t see it, tap “···” first)','Choose “Add to Home Screen”','Tap “Add”'], androidSteps:['Open this page in Chrome','Tap the “⋮” menu','Choose “Install app” or “Add to Home screen”','Confirm with “Install”'], stockNote:'Example photo', total:'Total', addr:'[Your address] · [Phone / WhatsApp]', hrs:'[Opening hours]', hero:'Your hair, your way', sub:'Pick your look and book in a minute', book:'Book now', popular:'Popular looks', all:'See all', where:'Find us', catalogTitle:'What would you like?', servicesTitle:'Services and prices', dateTitle:'Choose day and time', hour:'Free times', example:'Sample opening times', confirmTitle:'Confirm your booking', name:'Your name', phone:'Your phone', confirmBtn:'Confirm booking', done:'Your booking summary', demo:'This is a mock-up: nothing is sent yet.', mine:'My bookings', none:'No bookings yet', next:'Continue', chosen:'Selected', from:'from', navHome:'Home', navCatalog:'Looks', navServices:'Services', f:['All','Cut','Colour','Style and shape'],
  g:{style:'Styling',cut:'Haircut',color:'Colour',perm:'Perm',high:'Highlights and balayage',treat:'Treatments'}, gn:{color:'Roots and full colour include styling',high:'Highlights or balayage include toner'},
  s:{'st-s':'Short hair','st-m':'Medium length','st-l':'Long or extensions','st-p':'Styling + straighteners','cut-w':'Women’s cut','cut-m':'Men’s cut','col-r':'Root colour','col-all':'Full colour','col-cut':'Colour + cut','perm':'Perm','hl-s':'Highlights, short','hl-m':'Highlights, medium','hl-l':'Highlights, long','air':'AirTouch','ker':'Keratin'},
  k:['Bob cut','Soft waves','Balayage','AirTouch blonde','Bold colour','Curls','Keratin sleek','Men’s cut'] },
 ca: { install:'Instal·la l’app', installSub:'Tingues-la a la pantalla d’inici del mòbil', close:'Tancar', iosSteps:['Obre aquesta pàgina a Safari','Toca «Compartir» (si no el veus, toca abans «···»)','Tria «Afegir a la pantalla d’inici»','Toca «Afegir»'], androidSteps:['Obre aquesta pàgina a Chrome','Toca el menú «⋮»','Tria «Instal·lar l’aplicació» o «Afegir a la pantalla d’inici»','Confirma amb «Instal·lar»'], stockNote:'Foto orientativa', total:'Total', addr:'[La teva adreça] · [Telèfon / WhatsApp]', hrs:'[El teu horari]', hero:'Els teus cabells, a la teva manera', sub:'Tria el teu look i reserva en un minut', book:'Reservar cita', popular:'Looks populars', all:'Veure’ls tots', where:'On som', catalogTitle:'Què et vols fer?', servicesTitle:'Serveis i preus', dateTitle:'Tria dia i hora', hour:'Hores lliures', example:'Horaris d’exemple', confirmTitle:'Confirma la teva cita', name:'El teu nom', phone:'El teu telèfon', confirmBtn:'Confirmar reserva', done:'Resum de la teva cita', demo:'És un esbós: encara no s’envia res.', mine:'Les meves cites', none:'Encara no tens cites', next:'Continuar', chosen:'Triats', from:'des de', navHome:'Inici', navCatalog:'Catàleg', navServices:'Serveis', f:['Tots','Tall','Color','Pentinat i forma'],
  g:{style:'Pentinat',cut:'Tall',color:'Color',perm:'Permanent',high:'Metxes i balayage',treat:'Tractaments'}, gn:{color:'Arrels i tot el cabell inclouen pentinat',high:'Metxes o balayage inclouen matís'},
  s:{'st-s':'Cabell curt','st-m':'Mitja melena','st-l':'Llarg o amb extensions','st-p':'Pentinat + planxa','cut-w':'Tall dona','cut-m':'Tall home','col-r':'Tint d’arrels','col-all':'Tint complet','col-cut':'Tint + tall','perm':'Permanent','hl-s':'Metxes, cabell curt','hl-m':'Metxes, mitja melena','hl-l':'Metxes, cabell llarg','air':'AirTouch','ker':'Queratina'},
  k:['Tall bob','Ones suaus','Balayage','Ros AirTouch','Color intens','Rínxols','Llis queratina','Tall home'] }
};
const SV = [
 ['style',[['st-s',10,10],['st-m',15,15],['st-l',20,20],['st-p',30,30]]],
 ['cut',[['cut-w',30,30],['cut-m',15,15]]],
 ['color',[['col-r',30,30],['col-all',40,40],['col-cut',50,50]]],
 ['perm',[['perm',50,50,true]]],
 ['high',[['hl-s',50,50],['hl-m',60,70],['hl-l',80,80,true],['air',100,100,true]]],
 ['treat',[['ker',100,100,true]]]
];
const BOB='M80 26C46 26 34 54 34 84L32 118C48 128 112 128 128 118L126 84C126 54 114 26 80 26Z';
const LONG='M80 24C46 24 36 52 36 86L30 172C50 178 110 178 130 172L124 86C124 52 114 24 80 24Z';
const WAVE='M80 24C46 24 36 52 38 80C40 96 24 106 32 122C40 138 22 148 34 166C44 176 62 168 72 174C80 178 92 168 100 174C112 178 132 172 128 160C122 146 142 136 128 120C118 106 130 94 122 80C124 52 114 24 80 24Z';
const TIPW='M33 118C50 100 62 132 80 112C96 96 112 126 128 112C142 136 122 146 128 160C132 172 112 178 100 174C92 168 80 178 72 174C62 168 44 176 34 166C22 148 40 138 33 118Z';
const TIPL='M33 124L48 108L62 130L80 106L98 130L112 108L127 124L130 172C110 178 50 178 30 172Z';
const CURL='M80 22c12-6 24 2 26 8c12 0 20 10 18 20c10 6 14 18 6 28c8 8 8 20-2 28c4 12-6 22-18 20c-4 12-20 14-30 6c-10 8-26 6-30-6c-12 2-22-8-18-20c-10-8-10-20-2-28c-8-10-4-22 6-28c-2-10 6-20 18-20c2-6 14-14 26-8z';
const MEN='M80 34C56 34 46 52 48 74C49 88 56 102 66 108L94 108C104 102 111 88 112 74C114 52 104 34 80 34Z';
const LL='M64 42C50 80 56 120 48 164M80 30L80 168M96 42C110 80 104 120 112 164';
const LK=[
 ['cut','cut-w',BOB,'M0 0','#3B2418','#3B2418','M64 42C50 70 52 90 48 114M80 32L80 118M96 42C110 70 108 90 112 114','#F6DDE6'],
 ['style','st-l',WAVE,'M0 0','#6B3E26','#6B3E26','M62 42C48 80 62 110 46 160M80 30C70 80 92 120 78 168M100 44C116 80 98 120 116 160','#E8DDF3'],
 ['color','hl-m',WAVE,TIPW,'#4A2E1F','#D9A86C',LL,'#FBE6D4'],
 ['color','air',LONG,TIPL,'#9A7658','#F1DDB0',LL,'#DDE9F2'],
 ['color','col-all',LONG,'M0 0','#9B2F2A','#9B2F2A',LL,'#F9DAD6'],
 ['style','perm',CURL,'M0 0','#5A3522','#5A3522','M60 50c14 4 4 18 16 22M100 48c-14 6-2 18-14 26M54 86c14 2 8 16 20 18M104 86c-14 2-8 16-20 18','#E2EFDF'],
 ['style','ker',LONG,'M0 0','#231719','#231719',LL,'#EDE6DF'],
 ['cut','cut-m',MEN,'M0 0','#33241C','#33241C','M66 46C74 40 90 40 98 48M60 60C72 52 92 52 102 62','#DDE6EA']
];
const FK=['all','cut','color','style'];
const LG=['cut','style','high','high','color','perm','treat','cut'];
const LS=['cut-w','','','air','col-all','perm','ker','cut-m'];
const LF={1:10,2:50};
// Flags drawn as five stroked layers: [path, colour, width]
const NO=['M0 0','none',0];
const ST='M0 0L30 20M30 0L0 20', CR='M15 0V20M0 10H30';
const LANGS=['ru','es','en','ca'];
const FLAGS={
 ru:['Русский',['M0 3.33H30','#FFFFFF',6.7],['M0 10H30','#0039A6',6.7],['M0 16.67H30','#D52B1E',6.7],NO,NO],
 es:['Español',['M0 10H30','#F1BF00',20],['M0 2.5H30M0 17.5H30','#AA151B',5],NO,NO,NO],
 en:['English',['M0 10H30','#012169',20],[ST,'#FFFFFF',4],[ST,'#C8102E',1.6],[CR,'#FFFFFF',6.6],[CR,'#C8102E',4]],
 ca:['Català',['M0 10H30','#FCDD09',20],['M0 3.33H30M0 7.78H30M0 12.22H30M0 16.67H30','#DA121A',2.22],NO,NO,NO]
};
