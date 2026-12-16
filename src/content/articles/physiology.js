/**
 * Текст статьи «Физиология» (/articles/physiology).
 * Основа — авторский текст «Статьи: Физиология» (PDF, 14.12.2026).
 * ru — русский текст, en — английский перевод (по словарю docs/DICTIONARY.md).
 * Если ключа нет в en, на английской странице показывается русский текст.
 * [[текст]] — будущая ссылка на другую статью: выделяется цветом, пока не кликабельна.
 * Порядок блоков на странице задаётся в ArticlePhysiology.jsx.
 */
export const physiology = {
    ru: {
        title: 'Физиология',
        intro1: 'Одной из главных особенностей физиологии глубоководных виверн является морфологическая адаптивность — способность организма изменять своё строение под влиянием окружающей среды. Этот процесс начинается ещё на стадии развития детёныша в яйце и продолжается на протяжении всей жизни.',
        intro2: 'С морфологической адаптивностью тесно связан [[Вирпулис]] — природная способность виверн управлять изменениями собственного тела. Его происхождение и принципы действия до сих пор остаются загадкой даже для самих виверн.',
        intro3: 'Одни считают Вирпулис даром, необходимым для выживания в суровых условиях океана. Другие относятся к нему с опасением и предпочитают избегать разговоров о нём. Обе особенности оказывают большое влияние на физиологию виверн, их внешний облик и физические возможности.',

        appearanceTitle: 'Внешний вид',
        appearance1: 'По своему строению глубоководные виверны напоминают драконов, но вместо передних лап у них большие крылья с длинными гибкими пальцами. С их помощью виверны передвигаются по суше, плавают и летают.',
        appearance2: 'Большой палец крыла и его коготь позволяют удерживать предметы, хвататься за поверхности, указывать на что-либо и делать простые письменные записи. Однако мелкая моторика у виверн развита слабее, чем у драконов. В повседневной жизни они также используют цепкие задние лапы, зубы, рога и, при достаточной подвижности, хвост.',
        appearance3: 'Несмотря на общие черты вида, строение тела каждой виверны индивидуально. У некоторых с рождения присутствуют дополнительные отростки, гребни или мембраны. Они могут выполнять как практическую, так и декоративную функцию.',
        appearance4: 'Одни виверны стремительно скользят в воде благодаря развитым спинным гребням, другие быстрее передвигаются по суше за счёт узких крыльев и небольшого тела. Кто-то способен видеть в полной темноте, а кто-то из-за высокой чувствительности глаз к свету больше полагается на осязание. Одни могут проглотить целого моллюска вместе с раковиной, другие не чувствуют запаха крови и вместо охоты предпочитают питаться морскими растениями.',
        appearance5: 'При этом не все анатомические особенности приносят пользу. Некоторые из них могут ограничивать физические возможности виверны и значительно усложнять её повседневную жизнь.',

        colorTitle: 'Окрас и чешуя',
        color1: 'Ещё находясь в яйце, детёныш виверны впитывает краски окружающего мира. Его будущий облик зависит как от наследственных особенностей, так и от природных условий, в которых он развивается. Даже на последних стадиях развития малейшие изменения извне могут повлиять на его внешность.',
        color2: 'Окрас может меняться и после рождения. На него влияют условия обитания и даже питание. Например, если виверна на протяжении многих лет питается розовыми креветками, её чешуя постепенно может приобрести розоватый оттенок.',
        color3: 'Несмотря на большое разнообразие окрасов, среди глубоководных виверн не встречаются полностью белые особи. Даже на самой светлой чешуе присутствуют цветные вкрапления и оттенки. Чрезмерно яркие и контрастные окрасы также встречаются редко, поскольку затрудняют маскировку и делают виверну заметной для хищников.',
        color4: 'На больших глубинах можно встретить виверн со светящимися участками тела. Интенсивность их свечения может зависеть от эмоционального состояния и индивидуальных особенностей виверны. Осознанно управлять этим свечением она не способна.',
        color5: 'Кожа виверн покрыта чешуёй разного размера. Преимущественно это мелкая и средняя чешуя, создающая на теле живые переливы. Реже встречаются крупные чешуйчатые пластины, которые придают виверне более массивный и защищённый вид.',

        sizeTitle: 'Размеры и рост',
        size1: 'Размеры глубоководных виверн могут сильно различаться. В среднем взрослая виверна примерно вдвое меньше дракона и вдвое крупнее дрейка. Однако эти пропорции условны и зависят от возраста, телосложения и условий обитания.',
        size2: 'Виверны растут на протяжении всей жизни, хотя с возрастом этот процесс постепенно замедляется. Некоторые особи со временем достигают настолько внушительных размеров, что могут превосходить даже драконов.',
        size3: 'Особую возрастную группу составляют [[Великие стражи]], о которых подробнее рассказывается в отдельной статье.',

        sensesTitle: 'Органы чувств',
        senses1: 'Зрение глубоководных виверн хорошо приспособлено к условиям слабого освещения. Они различают цвета и достаточно хорошо видят на суше, однако их глаза чувствительны к яркому свету. Слух позволяет им одинаково хорошо воспринимать звуки как в воде, так и на суше.',
        senses2: 'У некоторых виверн присутствует особый орган чувств, напоминающий боковую линию у рыб. Он позволяет улавливать малейшие колебания воды и изменения в её движении. Обладатели такой особенности нередко занимаются наблюдением за течениями и предсказанием погоды в составе соответствующих подразделений клана.',
        senses3: 'Степень развития органов чувств индивидуальна. От неё во многом зависят охотничьи навыки виверны, её способность ориентироваться в пространстве и выбор рода деятельности.',

        waterTitle: 'Жители воды или суши?',
        water1: 'Большинство глубоководных виверн обладают двойной дыхательной системой — жабрами и лёгкими. Это позволяет им свободно дышать как под водой, так и на суше. Однако встречаются особи, которые рождаются без лёгких и могут жить только в водной среде. Оба варианта естественны для этого вида.',
        breathingBothTitle: 'Есть жабры и лёгкие',
        breathingBothText: 'Вариант нормы, который встречается у большинства глубоководных виверн. Особь может находиться как в воде, так и на суше.',
        breathingGillsTitle: 'Лёгкие отсутствуют',
        breathingGillsText: 'Тоже вариант нормы, но при котором глубоководная виверна не может выходить на сушу, живя только под водой.',
        water2: 'Многие виверны проводят всю жизнь под водой, так и не узнав, что значит ощущать воздух на собственной коже. Другие способны навсегда покинуть Дом воды и со временем приспособиться к жизни на суше. Первое время это доставляет им немало дискомфорта: их чешуя, привыкшая к постоянному контакту с водой, будет «скучать» по влаге.',
        water3: 'Большинство виверн также способны жить в пресной воде, хотя чувствуют себя в ней менее комфортно. Если не учитывать исторические конфликты между народами, они вполне могут селиться у рек и озёр, живя бок о бок с сухопутными обитателями Морской Реминисценции.',
        gillsTitle: 'Жабры и лёгкие',
        gills1: 'В отличие от лёгких, жабры присутствуют у каждой виверны с рождения. Обычно этот парный орган располагается в области шеи или за щеками, скрываясь под рогами или мембранами. Реже встречаются особи, у которых жабры расположены ближе к грудине или по бокам тела в районе рёбер.',
        gills2: 'Во время плавания виверны могут слегка приоткрывать рот, направляя воду к жабрам. Здесь происходит газообмен, благодаря которому организм получает необходимый кислород. При этом для дыхания виверне необязательно находиться в движении.',
        gills3: 'Лёгкие используются исключительно для дыхания воздухом, будь то на поверхности или в подводных пещерах с воздушными карманами. В таких условиях жабры закрываются чешуйчатыми пластинами, которые защищают их от пересыхания и сохраняют влажность до следующего погружения.',

        musclesTitle: 'Мышцы и кости',
        muscles1: 'Способность виверн передвигаться в воде, по суше и в воздухе обеспечивается особым строением скелета и мускулатуры. Их кости имеют относительно небольшую плотность, оставаясь при этом достаточно прочными, чтобы выдерживать значительные физические нагрузки.',
        anatomySkeleton: 'Костный скелет',
        anatomyMuscles: 'Мускулатура',
        anatomyReconstruction: 'Реконструкция',
        muscles2: 'На грудине виверн расположен хорошо развитый киль, к которому крепятся крупные грудные мышцы. Благодаря развитой мускулатуре виверны способны поднимать в воздух большой вес и удерживать его непродолжительное время. Некоторые особи обладают особой выносливостью и могут преодолевать огромные расстояния по воздуху. В прошлом именно таких виверн отправляли на сушу в качестве разведчиков.',
        muscles3: 'Длинный гибкий позвоночник и эластичные сухожилия позволяют вивернам плавно изгибать тело и быстро менять направление движения под водой. В маневрировании также участвует хвост, на котором у некоторых особей располагаются дополнительные гребни или плавники.',
        muscles4: 'Виверны обладают немалой физической силой, однако их способности в бою во многом зависят от индивидуального строения тела, развитости мускулатуры, формы когтей, наличия шипов и других анатомических особенностей.',

        pressureTitle: 'Давление и температура',
        pressure1: 'Несмотря на способность переносить перепады температуры, холод остаётся одной из главных слабостей глубоководных виверн. Они плохо приспособлены к жизни в полярных широтах, где температура воды может опускаться до −2 °C. Даже попытки адаптировать организм к таким условиям с помощью Вирпулиса редко оказываются успешными.',
        pressure2: 'На суше виверны легче переносят жару и засуху, чем низкие температуры. Особенно опасны для них заснеженные высокогорья и ледяные пустоши.',
        pressure3: 'Перепады давления, напротив, практически не влияют на организм виверн. Они могут свободно перемещаться между различными глубинами океана. Однако после длительной жизни на суше возвращение на большую глубину иногда сопровождается временным недомоганием, головной болью или внезапным приступом паники.',

        needsTitle: 'Базовые потребности',
        needs1: 'Как и другим живым существам, вивернам необходимы пища, вода, кислород, сон и безопасное укрытие. Однако индивидуальные особенности организма во многом определяют их повседневные потребности.',
        foodTitle: 'Питание',
        food1: 'Уже с раннего детства виверна исследует окружающий мир и пробует разнообразную пищу: от морских растений и коралловых полипов до ракообразных и крупных рыб. По мере взросления организм виверны может претерпевать значительные изменения. У неё могут вырасти дополнительные плавники или даже исчезнуть клыки. Такие изменения напрямую влияют на её охотничьи навыки и выбор пищи.',
        food2: 'Сила и выносливость виверн во многом зависят от питания. Поэтому они стараются разнообразить свой рацион, употребляя в пищу мясо, морские растения, кораллы, подводные плоды, ягоды и даже грибы. Пищеварительная система многих виверн способна справляться с довольно твёрдой пищей, включая кости и раковины. Если особенности организма мешают виверне самостоятельно добывать достаточно пищи, она может обратиться за помощью к сородичам или [[присоединиться к общине]] ради выживания.',
        drinkTitle: 'Вода',
        drink1: 'Находясь в океане, виверны не нуждаются в дополнительном питье. Однако на суше они гораздо чаще испытывают жажду. Чтобы утолить её, виверне достаточно выпить воды или погрузиться в ближайший водоём.',
        sleepTitle: 'Сон',
        sleep1: 'Виверны преимущественно спят ночью, однако для восстановления сил им требуется меньше времени, чем многим другим обитателям Морской Реминисценции. Глубокий сон в океане таит немало опасностей. Поэтому виверны спят чутко, улавливая малейшие колебания воды. Иногда спящих детёнышей течением уносит далеко от места отдыха. По этой причине взрослые стараются выбирать закрытые и защищённые укрытия. Во время сна виверна может свернуться калачиком, зацепившись хвостом за растения или корни морских деревьев.',

        exploreTitle: 'Исследуйте мир виверн',
        exploreText: 'Узнайте больше о жизни, культуре и особенностях глубоководных виверн. Изучите их общины, кланы, традиции и многое другое в других статьях нашего проекта.',
        backButton: 'Категории',
    },
    en: {
        title: 'Physiology',
        intro1: 'One of the key features of deep sea wyvern physiology is morphological adaptability — the body’s ability to change its structure under the influence of the environment. This process begins while the young wyvern is still developing inside the egg and continues throughout its life.',
        intro2: 'Closely linked to morphological adaptability is [[Virpulis]], the natural ability of wyverns to control changes in their own bodies. Its origin and how it works remain a mystery even to the wyverns themselves.',
        intro3: 'Some see Virpulis as a gift needed to survive in the harsh conditions of the ocean. Others are wary of it and prefer not to talk about it. Both features have a great impact on wyvern physiology, appearance and physical abilities.',

        appearanceTitle: 'Appearance',
        appearance1: 'In their build, deep sea wyverns resemble dragons, but instead of front legs they have large wings with long, flexible fingers. Wyverns use them to walk on land, swim and fly.',
        appearance2: 'The thumb of the wing and its claw let a wyvern hold objects, grip surfaces, point at things and make simple written notes. However, wyverns have weaker fine motor skills than dragons. In everyday life, they also use their grasping hind legs, teeth, horns and, if it is flexible enough, their tail.',
        appearance3: 'Although they share common traits, every wyvern’s body is unique. Some are born with extra growths, crests or membranes. These can be practical or purely decorative.',
        appearance4: 'Some wyverns glide swiftly through the water thanks to well-developed dorsal crests, while others move faster on land thanks to their narrow wings and small bodies. Some can see in complete darkness, while others rely more on touch because their eyes are very sensitive to light. Some can swallow a whole mollusk, shell and all, while others cannot smell blood and prefer to eat sea plants instead of hunting.',
        appearance5: 'Not all anatomical features are useful, though. Some can limit a wyvern’s physical abilities and make its everyday life much harder.',

        colorTitle: 'Coloration and Scales',
        color1: 'While still in the egg, a young wyvern absorbs the colors of the world around it. Its future appearance depends both on inherited traits and on the natural conditions in which it develops. Even in the last stages of development, the smallest outside changes can affect how it looks.',
        color2: 'Coloration can also change after hatching. It is affected by the environment and even by diet. For example, if a wyvern eats pink shrimp for many years, its scales may slowly take on a pinkish tint.',
        color3: 'Despite the wide variety of colors, there are no completely white deep sea wyverns. Even the lightest scales have colored flecks and tints. Very bright, high-contrast colors are also rare, because they make camouflage harder and draw the attention of predators.',
        color4: 'In the great depths, you can meet wyverns with glowing patches on their bodies. How strongly they glow can depend on the wyvern’s mood and individual traits. A wyvern cannot control this glow on purpose.',
        color5: 'A wyvern’s skin is covered in scales of different sizes. Most of them are small and medium scales that create a lively shimmer across the body. Large scale plates are less common; they give a wyvern a heavier, more armored look.',

        sizeTitle: 'Size and Growth',
        size1: 'Deep sea wyverns vary greatly in size. On average, an adult wyvern is about half the size of a dragon and twice the size of a drake. However, these proportions are only approximate and depend on age, build and living conditions.',
        size2: 'Wyverns keep growing throughout their lives, although this process slows down with age. Over time, some of them grow so large that they can even outgrow dragons.',
        size3: 'The [[Great Wardens]] form a special age group. You can read more about them in a separate article.',

        sensesTitle: 'Senses',
        senses1: 'The eyesight of deep sea wyverns is well adapted to low light. They can tell colors apart and see fairly well on land, but their eyes are sensitive to bright light. Their hearing works equally well in water and on land.',
        senses2: 'Some wyverns have a special sense organ similar to the lateral line of fish. It lets them pick up the slightest vibrations in the water and changes in its flow. Wyverns with this trait often watch the currents and forecast the weather as part of the clan groups responsible for it.',
        senses3: 'How well the senses are developed differs from wyvern to wyvern. It largely shapes a wyvern’s hunting skills, its sense of direction and the occupation it chooses.',

        waterTitle: 'Creatures of Water or Land?',
        water1: 'Most deep sea wyverns have a double breathing system — gills and lungs. This lets them breathe freely both underwater and on land. However, some wyverns are born without lungs and can only live in water. Both variants are natural for this species.',
        breathingBothTitle: 'Gills and Lungs',
        breathingBothText: 'A normal variant found in most deep sea wyverns. Such a wyvern can live both in water and on land.',
        breathingGillsTitle: 'No Lungs',
        breathingGillsText: 'Also a normal variant, but such a wyvern cannot go onto land and lives only underwater.',
        water2: 'Many wyverns spend their whole lives underwater and never learn what it feels like to have air on their skin. Others can leave the underwater world forever and, over time, adapt to life on land. At first, this brings them a lot of discomfort: their scales, used to constant contact with water, “miss” the moisture.',
        water3: 'Most wyverns can also live in fresh water, although they feel less comfortable there. Setting aside the historical conflicts between peoples, they could easily settle by rivers and lakes, living side by side with the land dwellers of Sea Reminiscence.',
        gillsTitle: 'Gills and Lungs',
        gills1: 'Unlike lungs, gills are present in every wyvern from birth. This paired organ is usually found on the neck or behind the cheeks, hidden under the horns or membranes. Less often, a wyvern’s gills are closer to the chest or on the sides of the body near the ribs.',
        gills2: 'While swimming, wyverns can open their mouths slightly to direct water to the gills. There, gas exchange takes place, giving the body the oxygen it needs. A wyvern does not have to keep moving to breathe.',
        gills3: 'Lungs are used only for breathing air, whether at the surface or in underwater caves with air pockets. In these conditions, the gills are covered by scaly plates that protect them from drying out and keep them moist until the next dive.',

        musclesTitle: 'Muscles and Bones',
        muscles1: 'Wyverns can move in water, on land and in the air thanks to the special structure of their skeleton and muscles. Their bones have a relatively low density, yet they are strong enough to handle heavy physical strain.',
        anatomySkeleton: 'Skeleton',
        anatomyMuscles: 'Muscles',
        anatomyReconstruction: 'Reconstruction',
        muscles2: 'A wyvern’s breastbone has a well-developed keel that anchors its large chest muscles. Thanks to these strong muscles, wyverns can lift heavy loads into the air and hold them for a short time. Some wyverns have exceptional stamina and can fly over vast distances. In the past, such wyverns were sent to the land as scouts.',
        muscles3: 'A long, flexible spine and elastic tendons let wyverns bend their bodies smoothly and quickly change direction underwater. The tail also helps them maneuver, and some wyverns have extra crests or fins on it.',
        muscles4: 'Wyverns are physically strong, but how well they fight depends largely on their individual build, muscle development, claw shape, spikes and other anatomical features.',

        pressureTitle: 'Pressure and Temperature',
        pressure1: 'Although wyverns can handle changes in temperature, cold remains one of their main weaknesses. They are poorly suited to life in the polar regions, where the water temperature can drop to −2 °C. Even attempts to adapt the body to such conditions with Virpulis rarely succeed.',
        pressure2: 'On land, wyverns cope with heat and drought better than with cold. Snowy highlands and icy wastelands are especially dangerous for them.',
        pressure3: 'Pressure changes, on the other hand, hardly affect wyverns at all. They can move freely between different depths of the ocean. However, after living on land for a long time, returning to great depths can sometimes cause temporary sickness, headaches or a sudden panic attack.',

        needsTitle: 'Basic Needs',
        needs1: 'Like other living beings, wyverns need food, water, oxygen, sleep and safe shelter. However, the individual features of their bodies largely shape their everyday needs.',
        foodTitle: 'Food',
        food1: 'From early childhood, a wyvern explores the world around it and tries all kinds of food: from sea plants and coral polyps to crustaceans and large fish. As a wyvern grows up, its body can change a lot. It may grow extra fins or even lose its fangs. Such changes directly affect its hunting skills and choice of food.',
        food2: 'A wyvern’s strength and stamina depend largely on its diet. That is why wyverns try to eat a varied diet: meat, sea plants, corals, underwater fruits, berries and even mushrooms. Many wyverns can digest fairly hard food, including bones and shells. If its body makes it hard for a wyvern to find enough food on its own, it can ask its kin for help or [[join a community]] to survive.',
        drinkTitle: 'Water',
        drink1: 'In the ocean, wyverns do not need to drink. On land, however, they get thirsty much more often. To quench their thirst, they only need to drink some water or dive into the nearest pond or lake.',
        sleepTitle: 'Sleep',
        sleep1: 'Wyverns mostly sleep at night, but they need less time to recover than many other inhabitants of Sea Reminiscence. Deep sleep in the ocean holds many dangers. That is why wyverns sleep lightly, sensing the slightest movement of the water. Sometimes currents carry sleeping young wyverns far from their resting place. For this reason, adults try to choose closed, sheltered places to sleep. While sleeping, a wyvern may curl up into a ball, hooking its tail around plants or the roots of sea trees.',

        exploreTitle: 'Explore the World of Wyverns',
        exploreText: 'Learn more about the life, culture and traits of deep sea wyverns. Discover their communities, clans, traditions and much more in the other articles of the project.',
        backButton: 'Back to Articles',
    },
};
