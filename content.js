/* =========================================================
   ALL YOUR TEXT AND PHOTOS LIVE HERE — ONE FILE.
   Every style variant reads from this, so editing a title
   here changes it everywhere.

   src    — filename inside photos/
   title  — {en, fr}
   ratio  — height as % of width (62 = horizontal, 150 = vertical)
   size   — grid version only: w6 full row · w4 · w3 half · w2 third
   shape  — cinema version only: wide · mid · tall
   spots  — OPTIONAL hidden details (main page only). Each one:
            x, y  = position in % from the top-left of the photo
            zoom  = how far it zooms in (2 to 5)
            text  = {en, fr} short note shown when someone finds it
   ========================================================= */

const UI = {
  strap:  { en:"Vieux-Québec after dark, plus landscapes and gardens around the province. Shot on a Sony a6700, edited by hand.",
            fr:"Le Vieux-Québec après la tombée du jour, avec des paysages et des jardins de la province. Photographié au Sony a6700, retouché à la main." },
  cue:    { en:"Scroll", fr:"Défiler" },
  about1: { en:"I shoot mostly on foot — walking a trail or a garden path until something lines up, then waiting for the light. Everything here is a single frame, edited but not built: exposure, colour and crop, nothing added that wasn't in front of the lens.",
            fr:"Je photographie surtout à pied — je marche un sentier ou une allée jusqu'à ce que quelque chose s'aligne, puis j'attends la lumière. Chaque image ici est une seule prise, retouchée mais pas construite : exposition, couleur et cadrage, rien ajouté qui n'était pas devant l'objectif." },
  about2: { en:"Prints and commissions are open. Email is the fastest way to reach me.",
            fr:"Impressions et mandats sont ouverts. Le courriel est le moyen le plus rapide de me joindre." },
  specs:  { body:{en:"Body",fr:"Boîtier"}, glass:{en:"Glass",fr:"Objectifs"}, edit:{en:"Edit",fr:"Retouche"}, based:{en:"Based",fr:"Basé"} },
  about:  { en:"About", fr:"À propos" },
  frames: { en:"frames", fr:"photos" },
  index:  { en:"Index", fr:"Index" },
  prev:   { en:"← Prev", fr:"← Préc." },
  next:   { en:"Next →", fr:"Suiv. →" },
  close:  { en:"Close ✕", fr:"Fermer ✕" },
  reset:  { en:"Reset", fr:"Réinitialiser" },
  hintMouse: { en:"Scroll to zoom · drag to move · double-click to zoom in", fr:"Molette pour zoomer · glisser pour déplacer · double-clic pour zoomer" },
  hintTouch: { en:"Pinch to zoom · hold to magnify", fr:"Pincer pour zoomer · maintenir pour agrandir" },
  found:  { en:"details found", fr:"détails trouvés" },
  nextDetail: { en:"Next detail →", fr:"Détail suivant →" },
  allFound: { en:"All found ✓", fr:"Tous trouvés ✓" }
};

const HERO = "photos/street-youville.jpg";

const SETS = [
  { id:"street", name:{en:"Street",fr:"Rue"}, note:{en:"Vieux-Québec, after dark",fr:"Vieux-Québec, à la nuit tombée"},
    photos:[
      {src:"street-undercastle2.jpg", title:{en:"Frontenac, looking up",fr:"Le Frontenac, vu d'en bas"}, exif:"30mm · ƒ2.5 · 1/50 · ISO 500", size:"w2", shape:"tall", ratio:150},
      {src:"street-street.jpg", title:{en:"Place d'Armes, blue hour",fr:"Place d'Armes, heure bleue"}, exif:"30mm · ƒ2.8 · 1/50 · ISO 400", size:"w2", shape:"tall", ratio:150,
        spots:[
          {x:57.0, y:46.8, zoom:3.4, text:{en:"One lantern, still warm against the blue.", fr:"Un lampadaire encore chaud contre le bleu."}},
          {x:57.7, y:57.8, zoom:3.4, text:{en:"A flower basket, hanging from the lamp post.", fr:"Un panier de fleurs suspendu au lampadaire."}},
          {x:69.5, y:52.3, zoom:3.6, text:{en:"10-minute parking, 8 am to 10 pm.", fr:"Stationnement de 10 min, de 8 h à 22 h."}}
        ]},
      {src:"street-light.jpg", title:{en:"Lamp and empty chairs",fr:"Lampadaire et chaises vides"}, exif:"50mm · ƒ5 · 1/8 · ISO 6400", size:"w2", shape:"tall", ratio:150,
        spots:[
          {x:54.2, y:53.6, zoom:3.4, text:{en:"String lights, hung between the trees.", fr:"Une guirlande lumineuse, accrochée entre les arbres."}}
        ]},
      {src:"street-street2.jpg", title:{en:"Popcorn shop, rue Sainte-Angèle",fr:"Boutique de popcorn, rue Sainte-Angèle"}, exif:"30mm · ƒ2 · 1/160 · ISO 1600", size:"w3", shape:"wide", ratio:62,
        spots:[
          {x:77.8, y:59.3, zoom:3.4, text:{en:"Popcorn being made, right behind the glass.", fr:"Le popcorn se fait juste derrière la vitre."}},
          {x:43.6, y:72.7, zoom:3.6, text:{en:"The sign asks: sweet or salty?", fr:"L'ardoise demande : sucré ou salé ?"}}
        ]},
      {src:"street-flowers.jpg", title:{en:"Champlain over the beds",fr:"Champlain au-dessus des massifs"}, exif:"30mm · ƒ1.6 · 1/50 · ISO 200", size:"w3", shape:"mid", ratio:62,
        spots:[
          {x:49.5, y:28.1, zoom:3.4, text:{en:"Champlain, against the last of the blue.", fr:"Champlain, contre les dernières lueurs bleues."}},
          {x:10.6, y:56.1, zoom:3.4, text:{en:"A sculpture, framed by flags and flowers.", fr:"Une sculpture, entre les drapeaux et les fleurs."}}
        ]},
      {src:"street-undercastle.jpg", title:{en:"Turret and cloud",fr:"Tourelle et nuage"}, exif:"30mm · ƒ4 · 1/4000 · ISO 100", size:"w3", shape:"mid", ratio:62},
      {src:"street-castle.jpg", title:{en:"The whole facade",fr:"La façade en entier"}, exif:"30mm · ƒ4.5 · 1/400 · ISO 100", size:"w3", shape:"wide", ratio:60,
        spots:[
          {x:81.8, y:56.0, zoom:4, text:{en:"A Canadian flag, flying above the rooftops.", fr:"Un drapeau canadien flotte au-dessus des toits."}},
          {x:81.2, y:72.1, zoom:4, text:{en:"A clock face on the dome tower.", fr:"Une horloge sur la tour à dôme."}},
          {x:12.8, y:91.5, zoom:3.4, text:{en:"A giant ice cream cone, parked under the awning.", fr:"Un cornet géant, juste sous l'auvent."}},
          {x:26.4, y:95.7, zoom:3.4, text:{en:"An old cannon, a few steps from the ice cream.", fr:"Un vieux canon, à deux pas des cornets."}}
        ]}
    ]},
  { id:"landscape", name:{en:"Landscape",fr:"Paysage"}, note:{en:"Québec, on foot",fr:"Le Québec, à pied"},
    photos:[
      {src:"wild-mountains.jpg", title:{en:"Valley and falls",fr:"Vallée et chute"}, exif:"18mm · ƒ7.1 · 1/100 · ISO 100", size:"w6", shape:"wide", ratio:52},
      {src:"wild-mountains2.jpg", title:{en:"Rolling green",fr:"Vallons verts"}, exif:"33mm · ƒ4.5 · 1/800 · ISO 100", size:"w6", shape:"wide", ratio:52},
      {src:"wild-waterfall.jpg", title:{en:"Full spring melt",fr:"Fonte printanière"}, exif:"29mm · ƒ8 · 1/500 · ISO 100", size:"w2", shape:"tall", ratio:150},
      {src:"wild-mountainriver.jpg", title:{en:"River in the valley",fr:"Rivière dans la vallée"}, exif:"73mm · ƒ6.3 · 1/125 · ISO 100", size:"w2", shape:"tall", ratio:150},
      {src:"wild-fleuve.jpg", title:{en:"Driftwood shore",fr:"Rive de bois flotté"}, exif:"49mm · ƒ10 · 1/160 · ISO 100", size:"w2", shape:"tall", ratio:150},
      {src:"street-pole.jpg", title:{en:"Wires over the field",fr:"Fils au-dessus du champ"}, exif:"64mm · 1/100 · ISO 500", size:"w3", shape:"mid", ratio:62},
      {src:"wild-afarwaterfall.jpg", title:{en:"Falls, seen from across",fr:"Chute vue d'en face"}, exif:"135mm · ƒ5.6 · 1/250 · ISO 400", size:"w3", shape:"mid", ratio:62},
      {src:"wild-canynon.jpg", title:{en:"Worn stone",fr:"Roche usée"}, exif:"114mm · ƒ11 · 1/320 · ISO 100", size:"w3", shape:"tall", ratio:145},
      {src:"wild-watercloseup.jpg", title:{en:"Whitewater, close",fr:"Rapides, en gros plan"}, exif:"38mm · ƒ11 · 1/4000 · ISO 1000", size:"w3", shape:"wide", ratio:58}
    ]},
  { id:"gardens", name:{en:"Gardens",fr:"Jardins"}, note:{en:"Cultivated, still",fr:"Cultivés, immobiles"},
    photos:[
      {src:"wild-japanbuilding.jpg", title:{en:"Pavilion and lotus",fr:"Pavillon et lotus"}, exif:"30mm · ƒ11 · 1/160 · ISO 100", size:"w3", shape:"tall", ratio:145},
      {src:"wild-pond.jpg", title:{en:"Cascade, green water",fr:"Cascade, eau verte"}, exif:"30mm · ƒ2 · 1/500 · ISO 100", size:"w3", shape:"tall", ratio:145},
      {src:"wild-hobbit.jpg", title:{en:"Greenhouse in the trees",fr:"Serre parmi les arbres"}, exif:"35mm · ƒ6.3 · 1/80 · ISO 100", size:"w4", shape:"wide", ratio:62},
      {src:"wild-smallwaterfall.jpg", title:{en:"Low water, old pines",fr:"Eau basse, vieux pins"}, exif:"30mm · ƒ9 · 1/50 · ISO 125", size:"w2", shape:"tall", ratio:140},
      {src:"wild-pond2.jpg", title:{en:"Dock in shade",fr:"Quai à l'ombre"}, exif:"69mm · ƒ9 · 1/200 · ISO 100", size:"w3", shape:"mid", ratio:62},
      {src:"wild-wild.jpg", title:{en:"Rock garden, August",fr:"Jardin de rocaille, août"}, exif:"30mm · ƒ11 · 1/400 · ISO 100", size:"w3", shape:"tall", ratio:145}
    ]},
  { id:"wildlife", name:{en:"Wildlife",fr:"Faune"}, note:{en:"Long lens, longer patience",fr:"Long téléobjectif, plus longue patience"},
    photos:[
      {src:"wild-bird.jpg", title:{en:"Blue jay in the rain",fr:"Geai bleu sous la pluie"}, exif:"121mm · ƒ5.6 · 1/200 · ISO 640", size:"w3", shape:"wide", ratio:62,
        spots:[
          {x:50.2, y:30.6, zoom:3.4, text:{en:"Wet crest, steady eye.", fr:"Crête mouillée, regard fixe."}},
          {x:30.5, y:51.0, zoom:3.6, text:{en:"White bars on the wing — a blue jay's signature.", fr:"Des barres blanches sur l'aile : la signature du geai bleu."}},
          {x:44.2, y:82.3, zoom:3.4, text:{en:"Gripping the wooden ledge.", fr:"Agrippé au rebord de bois."}}
        ]},
      {src:"wild-dog.jpg", title:{en:"Evening watch",fr:"Garde du soir"}, exif:"135mm · ƒ5.6 · 1/250 · ISO 160", size:"w3", shape:"mid", ratio:62,
        spots:[
          {x:64.8, y:36.9, zoom:3.4, text:{en:"Whatever it's watching is just out of frame.", fr:"Ce qui retient son attention est juste hors cadre."}}
        ]}
    ]}
];
