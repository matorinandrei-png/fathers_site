import type { Locale } from './i18n';

// French and Spanish catalog data. Russian and English live in artworks.json.
export type ArtworkTranslation = {
  title: string;
  size?: string | null;
  medium?: string | null;
  // The artist's own text about the work, one entry per paragraph.
  description?: string[];
};

const fr: Record<string, ArtworkTranslation> = {
  tenderness: { title: 'Tendresse', size: '60 × 50 cm', medium: 'Acrylique, technique mixte' },
  'red-flowers': { title: 'Énergie des fleurs rouges' },
  doubt: { title: 'Doute', size: '50 × 40 cm', medium: 'Acrylique, technique mixte' },
  'something-created': { title: 'Quelque chose s’est créé', size: '45 × 55 cm', medium: 'Acrylique, technique mixte' },
  pressure: { title: 'Pression', size: '70 × 50 cm', medium: 'Acrylique, technique mixte' },
  revival: { title: 'Renouveau', size: 'Deux toiles, 60 × 30 cm chacune', medium: 'Acrylique, pâte texturée, technique mixte' },
  'night-lanterns': { title: 'Lanternes de nuit', size: '50 × 40 cm', medium: 'Acrylique, technique mixte' },
  fall: { title: 'Automne. L’année vers le coucher du soleil', size: '50 × 40 cm', medium: 'Peinture 3D en relief, acrylique, pâte texturée, technique mixte' },
  'wedding-thoughts': { title: 'Pensées avant le mariage', size: 'Deux toiles, 50 × 70 cm chacune', medium: 'Acrylique, technique mixte' },
  'cold-enchantment': { title: 'Envoûtement froid', size: '50 × 60 cm', medium: 'Acrylique, technique mixte' },
  crossroads: { title: 'Carrefour', size: '50 × 70 cm', medium: 'Acrylique, technique mixte' },
  waltz: { title: 'Valse', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  hello: { title: 'Bonjour', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  aside: { title: 'À l’écart', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  sommelier: { title: 'Sommelier', size: '40 × 30 cm', medium: 'Acrylique, technique mixte' },
  'far-away': { title: 'Quelque part au loin', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  depth: { title: 'Profondeur', size: '40 × 30 cm', medium: 'Acrylique, technique mixte' },
  reaction: { title: 'Réaction', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  cold: { title: 'Froid', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  beginning: { title: 'Cela a commencé', size: '30 × 40 cm', medium: 'Acrylique, technique mixte' },
  awakening: { title: 'Éveil', size: '50 × 50 cm', medium: 'Acrylique, technique mixte' },
  shadows: { title: 'Déchaînement des ombres', size: '70 × 50 cm', medium: 'Acrylique, technique mixte' },
};

const es: Record<string, ArtworkTranslation> = {
  tenderness: { title: 'Ternura', size: '60 × 50 cm', medium: 'Acrílico, técnica mixta' },
  'red-flowers': { title: 'Energía de las flores rojas' },
  doubt: { title: 'Duda', size: '50 × 40 cm', medium: 'Acrílico, técnica mixta' },
  'something-created': { title: 'Algo se ha creado', size: '45 × 55 cm', medium: 'Acrílico, técnica mixta' },
  pressure: { title: 'Presión', size: '70 × 50 cm', medium: 'Acrílico, técnica mixta' },
  revival: { title: 'Renacer', size: 'Dos lienzos, 60 × 30 cm cada uno', medium: 'Acrílico, pasta texturizada, técnica mixta' },
  'night-lanterns': { title: 'Farolillos nocturnos', size: '50 × 40 cm', medium: 'Acrílico, técnica mixta' },
  fall: { title: 'Otoño. El año hacia el atardecer', size: '50 × 40 cm', medium: 'Pintura 3D en relieve, acrílico, pasta texturizada, técnica mixta' },
  'wedding-thoughts': { title: 'Pensamientos antes de la boda', size: 'Dos lienzos, 50 × 70 cm cada uno', medium: 'Acrílico, técnica mixta' },
  'cold-enchantment': { title: 'Encanto frío', size: '50 × 60 cm', medium: 'Acrílico, técnica mixta' },
  crossroads: { title: 'Encrucijada', size: '50 × 70 cm', medium: 'Acrílico, técnica mixta' },
  waltz: { title: 'Vals', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  hello: { title: 'Hola', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  aside: { title: 'Aparte', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  sommelier: { title: 'Sumiller', size: '40 × 30 cm', medium: 'Acrílico, técnica mixta' },
  'far-away': { title: 'En algún lugar lejano', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  depth: { title: 'Profundidad', size: '40 × 30 cm', medium: 'Acrílico, técnica mixta' },
  reaction: { title: 'Reacción', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  cold: { title: 'Frío', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  beginning: { title: 'Ha comenzado', size: '30 × 40 cm', medium: 'Acrílico, técnica mixta' },
  awakening: { title: 'Despertar', size: '50 × 50 cm', medium: 'Acrílico, técnica mixta' },
  shadows: { title: 'Estallido de sombras', size: '70 × 50 cm', medium: 'Acrílico, técnica mixta' },
};

const descriptionsFr: Record<string, string[]> = {
  'pressure': [
    'À première vue, le tableau paraît négligé, chaotique, mais c’est aussi mon sens.',
    'Je voulais montrer une force qui agit de façon inégale sur une unité de ma perception. Je nettoyais le châssis et je me suis planté une écharde dans la paume. Il a fallu retirer l’écharde.',
    'L’aiguille a facilement percé la peau et j’ai retiré le corps étranger. Un peu de sang s’est répandu de tous côtés. Dans ce travail, il y a l’élan, la pression, la piqûre, la douleur, puis tout s’est répandu et apaisé. Tout va bien !',
  ],
  'revival': [
    'Deux tableaux, deux commencements — réunis en un seul talisman familial.',
    'C’est ma perception de la difficulté avec laquelle, dans une famille, se nouent les liens entre le nourrisson et les parents. La naissance d’un enfant a donné une impulsion à de nouvelles sensations. Le renouveau est une renaissance physique et spirituelle, le passage d’un état inactif à un état vivant et créateur.',
    'Les boutons qui personnifient le nourrisson sont différents sur les deux tableaux. J’ai montré combien différemment le père et la mère perçoivent l’enfant.',
    'Sur chaque tableau du diptyque — chez lui comme chez elle — en bas, comme au fondement de l’être, j’ai montré des images d’anciennes runes russes. Pour elle — les runes féminines : amour, joie, finalité. Pour lui — les masculines : protection, sacrifice, prospérité. Allégorie de la protection de nos ancêtres.',
  ],
  'night-lanterns': [
    'Le fond noir de ce tableau personnifie les malheurs et les problèmes qui nous accompagnent aux différentes périodes de la vie.',
    'Les lanternes sont les actes de gens bons qui montrent la direction et la lumière dans cette obscurité, là où l’on peut vous aider.',
  ],
  'fall': [
    'Automne. L’année vers le coucher du soleil. Un tableau sur l’arrivée d’une saison tardive, l’approche de la fin du cycle naturel et l’extinction de la force vitale.',
    'Les couleurs de la nature changent : du vert saturé à un rouge révolutionnaire et bref avec ses nuances, puis enfin à un jaune qui s’éteint et pâlit peu à peu. Pour moi, c’est la maturité, mais en même temps le flétrissement, le passage de l’activité au repos.',
    'Attendons encore un peu — le printemps viendra, et alors nous remplirons tous de notre énergie. Mais plus tard. Maintenant, c’est l’automne. Le temps de la tristesse.',
  ],
  'cold-enchantment': [
    'Le tableau a été peint au début du printemps. Un pot vide se trouvait sur le rebord de la fenêtre.',
    'Pour l’été, ma femme y plante des fleurs annuelles. Dehors, il y a des congères et une grandeur hivernale.',
    'J’ai imaginé que, contre nature, il serait beau que des fleurs puissent s’épanouir dans le jardin en hiver. Envoûtement froid. Je n’y ressens pas de tristesse. C’est la force attirante et raffinée de la société vers la beauté dans des conditions irréalisables.',
  ],
  'shadows': [
    'Dans l’obscurité totale, il n’y a pas d’ombres. Mais l’obscurité totale n’existe pas non plus.',
    'L’énergie est toujours présente dans un état ou dans un autre, et elle n’est pas statique.',
    'Dans ce tableau, j’ai montré mes sensations de la couleur des impulsions du rayonnement de l’énergie, mon ouïe colorée. Les sources des impulsions sont différentes, elles se croisent et interagissent.',
    'Dans la réalité, ce peut être ainsi, ou bien autrement. Réfléchissons ensemble.',
    'C’est une symbolique subjective.',
  ],
  'far-away': [
    'Ce tableau parle de l’éternel et sans adresse. C’est certainement au-delà du visible. La naissance de quelque chose de nouveau et le changement de ce qui existe déjà se produisent en permanence, et nous ne le voyons pas.',
    'Le sentiment que « quelque part au loin » existe est là, mais le désir de le toucher reste inaccessible. Quoi que la science approche, l’horizon de la connaissance reculera lui aussi.',
    '« Quelque part au loin » existera toujours. Mes sensations sur cette toile sont ici et maintenant.',
  ],
  'depth': [
    'Cette œuvre me plaît beaucoup. Ici, l’écart entre l’idée de la création et le résultat est minime.',
    'Profondeur. La distance entre le fondement et la réalité. La richesse, la saturation de la vie émotionnelle. La capacité de pénétrer dans l’essence des choses sans oublier de « glisser » sur les expériences. Chacun de nous a son propre accès à l’inconscient, sa propre authenticité, sa propre échelle.',
    'J’ai montré la mienne.',
  ],
  'hello': [
    'Nous perdons tous quelque chose et trouvons quelque chose. Quand les émotions sont négatives, nous nous « détournons » souvent, nous nous écartons ou essayons de passer à côté. Quand elles sont positives, nous « disons » : « Bonjour ».',
    'Dans ce tableau, il y a une énergie positive. Ce n’est pas un « salut » formel. C’est un souhait poli et respectueux de vivre et d’être en bonne santé. Par cette œuvre, je souhaite à tous la santé et la prospérité !',
  ],
  'beginning': [
    'Comme il est difficile que tout commence, partout. L’essence même en est l’apparition de quelque chose de nouveau. Cela signifie-t-il que « l’ancien » changera lui aussi ou disparaîtra tout à fait ? Bien sûr. Comme il est incontestable que ce processus ne sera pas simple.',
    'Le tableau « Cela a commencé » parle de ce qui est déjà né. Déjà parti. Émotionnellement, avec éclat. Peut-être attendu depuis longtemps, peut-être inattendu.',
  ],
  'crossroads': [
    'Cette œuvre ne parle ni d’automobiles ni de piétons. Ce tableau parle d’émotions. Votre position a été croisée par une autre opinion. Vous formulez des arguments, certains se déchirent tout simplement, traîtreusement.',
    'C’est ici qu’apparaissent la confusion, la stupeur, l’embarras. Les postulats établis se colorent avec agitation des couleurs des bouleversements.',
    'Sur le tableau, il y a une pagaille, mais vous êtes ferme, sûr de vous et indomptable.',
  ],
  'awakening': [
    'L’éveil, dans mon travail, est le passage d’un état à un autre.',
    'J’ai montré la puissance, l’indomptabilité, l’élan. Il y a un centre de cette énergie. Dans différentes directions, des impulsions absolument différentes par leur structure et leur forme. Le rouge profond personnifie une force nouvelle, la passion et la grandeur. Il y aura quelque chose de nouveau, mais sous quelle forme ?',
    'On peut y réfléchir ensemble.',
  ],
  'reaction': [
    'Nous réagissons à tout ce qui se passe autour de nous. Par des réflexes, par les organes des sens, par la peau, par le cerveau et, bien sûr, par l’âme.',
    'Quelque chose s’est produit au fondement. Ici, la réaction est un changement en retour. Et il ne s’agit ni de physique ni de chimie.',
    'Dans le tableau, c’est la réponse de la psyché, rapide et forte. C’est l’écho de l’âme. Et qui peut y entrer et savoir comment c’est réellement ? On ne peut que deviner et supposer. Dans la réalité, nous percevons la réaction à travers nos actes. C’est possible, c’est visible.',
  ],
  'sommelier': [
    'Notre cerveau est un système neuronal très complexe. Nous, ses porteurs, ne savons souvent pas nous-mêmes en quoi il est le plus grand spécialiste. Pourquoi un sommelier ? Récemment, j’ai parlé avec un tel professionnel. Une compréhension profonde des cépages, des régions, des millésimes, des technologies de production et des accords avec les plats. Plus le budget, la psychologie et la communication.',
    'Tout est enchevêtré, tout est individuel sur le plan gustatif et psychologique. Comment cela se passe-t-il dans les connexions neuronales ? Peut-être ainsi ?',
  ],
  'aside': [
    'Quelque chose de significatif, de vif et d’actif est passé à côté. Peut-être sous l’effet du vent solaire et de la pression de la lumière ? Ou peut-être le destin a-t-il offert une « épreuve » et envoie-t-il un signal. J’ai vu ce tableau en songe. Que faire ? Comment réagir ? Tout semble calme autour. Il semble qu’il soit déjà tard, je n’ai pas saisi l’essentiel, ou peut-être est-il encore tôt et faut-il prendre la position « sur la ligne de départ » ? Cela vous est-il arrivé ?',
  ],
  'cold': [
    'Il y avait un jeu : « Chaud — froid ». C’est la métaphore de l’approche progressive d’un but par le retour d’information. Dans la vie, les gens cherchent souvent quelque chose. Chaud — tout près, tiède — proche, mais pas tout à fait, froid — loin, vous n’allez pas dans la bonne direction, et très froid — pas du tout dans la bonne direction.',
    'Cette œuvre parle d’un raté : j’avançais vite, et pas seul, mais il n’y avait pas d’indice à côté, nous avons tourné inutilement. Froid. Cela arrive. Et si vous êtes le chef, vous répondez pour tous. Mais la vie est belle et il y a toujours la possibilité de tout réparer, de se relever, de s’épousseter, d’évaluer la situation et de continuer dans la bonne direction.',
  ],
  'tenderness': [
    'Le tableau incarne un sentiment chaleureux et doux d’attachement et de sollicitude.',
    'Ici, il y a un toucher léger, le désir de s’élever, de protéger, de consoler et de défendre.',
    'Dans cette œuvre, il n’y a pas d’amour exigeant ni passionné. Ici, les tons pastel, les lignes souples, les formes floues. Mais en même temps, c’est une forme cachée de force : ce n’est pas une faiblesse, c’est une stabilité intérieure.',
  ],
  'wedding-thoughts': [
    'Cette œuvre m’a renvoyé à un ancien rite nuptial slave : le bain de la mariée.',
    'Il ne s’agit pas du tout d’hygiène. Ici, il y a une mort et une renaissance symboliques : par l’ablution rituelle, elle « meurt » dans son ancien statut et renaît dans un nouveau. Lui aussi dit adieu au passé et assume de nouveaux engagements.',
  ],
  'something-created': [
    'Eh bien, le voilà : c’est venu, c’est apparu, mais ce n’est pas encore formé.',
    'Le processus est en cours sur ce tableau même. Il semble inattendu et peu clair. Objectif. J’aimerais définir plus précisément ce trouble. Mais les « chats » qui grattent l’âme sont différents pour chacun.',
    'Cela arrive : des pressentiments surgissent — quelque chose s’est créé à l’intérieur !',
  ],
  'doubt': [
    'Tout est beau autour, tout est merveilleux. Et dans l’âme, quelque part au fond, il y a un conflit intérieur : la raison et les sentiments ne parviennent pas à une harmonie commune.',
    'Ce tableau parle du doute, de l’état d’incertitude, d’hésitation. Mais tout conflit est aussi une méthode de connaissance et, par conséquent, un moteur de croissance.',
    'Alors — en avant vers de nouveaux accomplissements !',
  ],
};

const descriptionsEs: Record<string, string[]> = {
  'pressure': [
    'A primera vista el cuadro parece descuidado, desordenado, pero eso también es mi sentido.',
    'Quería mostrar una fuerza que actúa de forma desigual sobre una unidad de mi percepción. Estaba limpiando el bastidor y me clavé una astilla en la palma. Tuve que sacar la astilla.',
    'La aguja atravesó la piel con facilidad y saqué el cuerpo extraño. Un poco de sangre se extendió en distintas direcciones. En esta obra hay impulso, presión, punción, dolor, y después todo se extendió y se calmó. ¡Todo está bien!',
  ],
  'revival': [
    'Dos cuadros, dos comienzos, unidos en un solo amuleto familiar.',
    'Es mi percepción de lo difícil que resulta en una familia establecer los lazos entre el bebé y los padres. El nacimiento de un hijo dio un impulso a nuevas sensaciones. El renacer es un renacimiento físico y espiritual, el paso de un estado inactivo a uno vivo y creador.',
    'Los capullos que personifican al bebé son distintos en los dos cuadros. Mostré cómo el padre y la madre perciben al niño de manera diferente.',
    'En cada cuadro del díptico —en el de él y en el de ella— abajo, como fundamento del ser, mostré imágenes de antiguas runas rusas. Para ella, las femeninas: amor, alegría, finalidad. Para él, las masculinas: protección, sacrificio, prosperidad. Alegoría de la protección de nuestros antepasados.',
  ],
  'night-lanterns': [
    'El fondo negro de este cuadro personifica los males y problemas que nos acompañan en distintas etapas de la vida.',
    'Los farolillos son los actos de personas buenas que muestran la dirección y la luz en esa oscuridad, donde pueden ayudarte.',
  ],
  'fall': [
    'Otoño. El año hacia el atardecer. Un cuadro sobre la llegada de una época tardía, el final del ciclo natural y el apagamiento de la fuerza vital.',
    'Los colores de la naturaleza cambian: del verde saturado a un rojo revolucionario y breve con sus matices y, por fin, a un amarillo que se apaga y palidece poco a poco. Para mí es madurez, pero al mismo tiempo marchitamiento, el paso de la actividad a la calma.',
    'Esperemos un poco y llegará la primavera, y entonces llenaremos a todos con nuestra energía. Pero después. Ahora es otoño. Tiempo de tristeza.',
  ],
  'cold-enchantment': [
    'El cuadro fue pintado a principios de primavera. En el alféizar había una maceta vacía.',
    'Para el verano mi mujer planta allí flores anuales. Detrás de la ventana hay nieve y una grandeza invernal.',
    'Imaginé que, contra la naturaleza, sería maravilloso que en invierno pudieran florecer algunas flores en el jardín. Encanto frío. Aquí no hay tristeza para mí. Es la fuerza atractiva y refinada de la sociedad hacia la belleza en condiciones irrealizables.',
  ],
  'shadows': [
    'En la oscuridad total no hay sombras. Pero la oscuridad total tampoco existe.',
    'La energía está siempre presente en un estado u otro, y no es estática.',
    'En este cuadro mostré mis sensaciones sobre el color de los impulsos de la radiación de la energía, mi oído cromático. Las fuentes de los impulsos son distintas; se cruzan e interactúan.',
    'En la realidad puede ser así, o puede ser de otra manera. Pensemos juntos.',
    'Es una simbología subjetiva.',
  ],
  'far-away': [
    'Este cuadro habla de lo eterno y sin dirección. Está sin duda más allá de lo visible. El nacimiento de algo nuevo y el cambio de lo que ya existe ocurren constantemente, y no lo vemos.',
    'La sensación de que «en algún lugar lejano» existe está ahí, pero el deseo de tocarlo resulta inalcanzable. Por mucho que la ciencia se acerque, el horizonte del conocimiento también se alejará.',
    '«En algún lugar lejano» existirá siempre. Mis sensaciones en este lienzo están aquí y ahora.',
  ],
  'depth': [
    'Esta obra me gusta mucho. Aquí la distancia entre la idea de la creación y el resultado es mínima.',
    'Profundidad. La distancia desde la base hasta la realidad. La riqueza y la saturación de la vida emocional. La capacidad de penetrar en la esencia de las cosas sin olvidar «deslizarse» por las vivencias. Cada uno de nosotros tiene su propio acceso al inconsciente, su propia autenticidad, su propia escala.',
    'Yo mostré la mía.',
  ],
  'hello': [
    'Todos perdemos algo y encontramos algo. Cuando las emociones son negativas, a menudo «nos damos la vuelta», nos apartamos o procuramos pasar de largo. Cuando son positivas, «decimos»: «Hola».',
    'En este cuadro hay energía positiva. No es un «hola» formal. Es un deseo cortés y respetuoso de vivir y estar sano. Con esta obra deseo a todos salud y bienestar.',
  ],
  'beginning': [
    'Qué difícil es que todo empiece en todas partes. La esencia misma de esto está en la aparición de algo nuevo. ¿Significa que lo «viejo» también cambiará o desaparecerá por completo? Sin duda. Como es indiscutible que ese proceso no será sencillo.',
    'El cuadro «Ha comenzado» habla de lo que ya ha surgido. Ya ha arrancado. Emocionalmente, con colorido. Quizás esperado desde hace tiempo, quizás inesperado.',
  ],
  'crossroads': [
    'Esta obra no habla de automóviles ni de peatones. Este cuadro habla de emociones. Tu posición ha sido cruzada por otra opinión. Formulas argumentos, y algunos simplemente se rompen de forma traicionera.',
    'Aquí aparecen la confusión, el aturdimiento, el desconcierto. Los postulados estables se tiñen con agitación de los colores de las conmociones.',
    'En el cuadro hay alboroto, pero tú eres firme, seguro e indomable.',
  ],
  'awakening': [
    'El despertar, en mi obra, es el paso de un estado a otro.',
    'Mostré la potencia, la indomabilidad, el empuje. Hay un centro de esa energía. En distintas direcciones hay impulsos absolutamente distintos por su estructura y su forma. El rojo profundo personifica una fuerza nueva, la pasión y la grandeza. Habrá algo nuevo, pero ¿en qué forma?',
    'Podemos pensarlo juntos.',
  ],
  'reaction': [
    'Reaccionamos a todo lo que ocurre a nuestro alrededor. Con reflejos, con los órganos de los sentidos, con la piel, con el cerebro y, por supuesto, con el alma.',
    'Algo ocurrió en la base. Aquí está la reacción: un cambio de respuesta. Y no se trata de física ni de química.',
    'En el cuadro está la respuesta de la psique, veloz y fuerte. Es la respuesta del alma. ¿Y quién puede entrar ahí y saber cómo es en realidad? Solo se puede adivinar y suponer. En la realidad palpamos la reacción por nuestras acciones. Eso se puede, eso es visible.',
  ],
  'sommelier': [
    'Nuestro cerebro es un sistema neuronal muy complejo. Nosotros, sus portadores, muchas veces ni siquiera sabemos en qué es el mayor especialista. ¿Por qué un sumiller? Hace poco hablé con un profesional así. Una comprensión profunda de las variedades de uva, las regiones, el año de la cosecha, la tecnología de producción y la combinación con la comida. Además, presupuesto, psicología y comunicación.',
    'Todo está enredado, todo es individual en el sentido gustativo y psicológico. ¿Cómo ocurre esto en las conexiones neuronales? ¿Quizás así?',
  ],
  'aside': [
    'Algo significativo, brillante y activo pasó de largo. ¿Quizás bajo el efecto del viento solar y la presión de la luz? O quizás el destino dio una «prueba» y envía una señal. Vi este cuadro en sueños. ¿Qué hacer? ¿Cómo reaccionar? Parece que todo alrededor está en silencio. Parece que ya es tarde, no comprendí la esencia, o quizás aún es pronto y hay que tomar la posición «en la salida». ¿Te ha pasado algo parecido?',
  ],
  'cold': [
    'Había un juego: «Caliente o frío». Es la metáfora del acercamiento gradual a la meta mediante la retroalimentación. En la vida, las personas suelen buscar algo. Caliente: muy cerca; tibio: cerca, pero no del todo; frío: lejos, vas en la dirección equivocada; y muy frío: del todo equivocada.',
    'Esta obra habla de un fallo: avanzaba rápido, y no solo, pero cerca no había ninguna pista, nos desviamos en vano. Frío. Pasa. Y si eres el que manda, respondes por todos. Pero la vida es hermosa y siempre hay posibilidad de arreglarlo todo, levantarse, sacudirse, valorar la situación y seguir en la dirección correcta.',
  ],
  'tenderness': [
    'El cuadro encarna un sentimiento cálido y suave de apego y cuidado.',
    'Aquí hay un contacto ligero, el deseo de estirarse hacia arriba, de proteger, consolar y defender.',
    'En esta obra no hay un amor exigente ni apasionado. Aquí hay tonos pastel, líneas suaves, formas difusas. Pero al mismo tiempo es una forma oculta de fuerza: no es debilidad, es una estabilidad interior.',
  ],
  'wedding-thoughts': [
    'Esta obra me remitió a un antiguo rito nupcial eslavo: el baño de la novia.',
    'Aquí no se trata en absoluto de higiene. Hay una muerte y un renacimiento simbólicos: mediante la ablución ritual ella «muere» en su antiguo estatus y renace en uno nuevo. Él también se despide del pasado y asume nuevas obligaciones.',
  ],
  'something-created': [
    'Pues aquí está: ha surgido, ha aparecido, pero todavía no ha tomado forma.',
    'El proceso está ocurriendo justo en este cuadro. Parece inesperado e impreciso. Objetivo. Me gustaría definir con más precisión ese desconcierto. Pero los «gatos» que arañan el alma son distintos en cada uno.',
    'Así pasa: surgen presentimientos — ¡algo se ha creado dentro!',
  ],
  'doubt': [
    'Todo es bello alrededor, todo es maravilloso. Y en el alma, en algún lugar de lo profundo, hay un conflicto interno: la razón y los sentimientos no llegan a una armonía común.',
    'Este cuadro habla de la duda, del estado de incertidumbre, de vacilación. Pero cualquier conflicto es también un método de conocimiento y, por tanto, un motor de crecimiento.',
    'Así que ¡adelante, hacia nuevas metas!',
  ],
};
const translations = { fr, es };
const descriptions: Record<'fr' | 'es', Record<string, string[]>> = { fr: descriptionsFr, es: descriptionsEs };

export function artworkTranslation(slug: string, locale: Locale): ArtworkTranslation | null {
  if (locale !== 'fr' && locale !== 'es') return null;
  const base = translations[locale][slug];
  if (!base) return null;
  const description = descriptions[locale][slug];
  return description ? { ...base, description } : base;
}

