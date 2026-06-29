const paginas = [

{
    video:"videos/video1.mp4",
    titulo:"Voy a cambiar y te lo demostraré con acciones.",
    texto:"Haré que cada cita sea especial, cambiare los malos habitos que tengo."
},

{
    video:"videos/video2.mp4",
    titulo:"Todo lo que haria por ti ",
    texto:"moveria el mundo por ti pero ahora son solo palabras ya te lo demostrare con mis acciones."
},

{
    video:"videos/video3.mp4",
    titulo:"el amor de este vago siempre sera para ti",
    texto:"para amarte tengo mil maneras, mil poemas solo pa' vos."
},

{
    video:"videos/video4.mp4",
    titulo:"no importan las cosas materiales si te tengo a ti ",
    texto:"mi mayor riqueza ahora es tener tu amistad y cariño pero pronto eso cambiara por que tendré tu amor y no necesito nada mas ."
},
{
    video:"videos/video5.mp4",
    titulo:"me gusta todo de ti ",
    texto:"todo de ti es perfecto, como tu no hay ninguna y cuando estamos juntos el tiempo pasa tan rapido......"
},
{
    video:"videos/video6.mp4",
    titulo:"Entendi que hay que darle tiempo a todo ",
    texto:"mi error es querer volver a una relacion a lo rapido, tu y yo cambiamos en muchos aspectos pero yo estoy dispuesto a amarte tal y como eres, yo luchare por lo nuestro y te volvere a enamorar mil veces mas si es necesario por que yo quiero todo con voz y nada ni nadie excepto tu me lo impedira "
},
{
    video:"",
    titulo:"volvamos a conocernos",
    texto:"Hoy no quiero que sea solo un dia cualquiera quiero recordarlo como el dia que todo cambio, el dia en el que empezaremos una nueva historia la cual espero nunca acabe, espero hoy empecemos de 0 se que antes yo fui muy inmaduro y te dejé una mala perspectiva de mi pero ahora quiero que conozcas la mejor version de mi la cual sinceramente ninguna chica conoce, quiero armar la mejor relacion entre tu y yo no te pido que mañana me ames yo te dare todo el tiempo que necesites y todo ese tiempo me ocupare de enamorarte mas cada dia, que cada ocacion que hagamos algo sea mas especial y no dejare que mi mal humor o mis impulsos nos arruinen los buenos momentos, habran riñas y peleas pero no dejare que el orgullo me gane y tratare de arreglar las cosas. Como te dije ese dia quiero que tengas la suficiente confianza de poder contarme todo sin ninguna duda yo estare para ayudarte           HAGAMOS UNA RELACION LA CUAL ENVIDIE TODO EL MUNDO DONDE TODO ESTE VASADO EN EL RESPETO Y LA CONFIANZA SOBRE TODO " 
    
}

];


let pagina = 0;

const video = document.getElementById("video");

const titulo = document.getElementById("titulo");

const texto = document.getElementById("texto");

function cargarPagina(){

    titulo.innerHTML = paginas[pagina].titulo;

    texto.innerHTML = paginas[pagina].texto;

    if(paginas[pagina].video != ""){

        video.style.display = "block";

        video.src = paginas[pagina].video;

        video.load();

        video.play();

    }else{

        video.pause();

        video.style.display = "none";

    }

}
function comenzar(){

    document.getElementById("inicio").style.display="none";

    document.getElementById("contenido").style.display="block";

    cargarPagina();

}

function siguiente(){

    if(pagina < paginas.length-1){

        pagina++;

        cargarPagina();

    }

}

function anterior(){

    if(pagina > 0){

        pagina--;

        cargarPagina();

    }

}