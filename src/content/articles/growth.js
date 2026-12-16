/**
 * Текст статьи «Этапы роста и взросления» (/articles/growth).
 * Основа — авторский текст «Статьи: Этапы роста» (PDF, 16.12.2026); структура и заключение — из макета статьи (Notion).
 * ru — русский текст, en — английский перевод (по словарю docs/DICTIONARY.md).
 * [[текст]] — будущая ссылка на другую статью: выделяется цветом, пока не кликабельна.
 * Порядок блоков на странице задаётся в ArticleGrowth.jsx.
 */
export const growth = {
    ru: {
        title: 'Этапы взросления',
        intro1: 'Средняя продолжительность жизни глубоководной виверны составляет около 170 лет. За это время она проходит несколько этапов взросления, каждый из которых сопровождается физическими изменениями, приобретением новых навыков и накоплением жизненного опыта.',
        intro2: 'Виверны продолжают расти на протяжении всей жизни. Наиболее заметный скачок роста приходится на период юной взрослости, а ближе к старости этот процесс постепенно замедляется. Однако по внешнему виду виверны не всегда можно определить её возраст. Например, на момент своего рассказа Альтумар находится на стадии юной взрослости, но из-за крупных размеров его легко принять за более зрелую особь.',
        intro3: 'Возрастные рамки, приведённые в этой статье, условны. Темпы физического и психологического развития во многом зависят от индивидуальных особенностей организма, условий жизни и окружения виверны.',

        stage0: '0. Яйцо: развитие от 2 до 6 лет',
        stage1: '1. Детёныш: 0–20 лет',
        stage2: '2. Подросток: 20–45 лет',
        stage3: '3. Юный взрослый: 45–70 лет',
        stage4: '4. Взрослый: 70–100 лет',
        stage5: '5. Глубоко взрослый: 100–135 лет',
        stage6: '6. Пожилой: 135–170 лет',
        stage7: '7. Великий страж: свыше 170 лет',
        stage8: '8. Древний патриарх: свыше 200 лет',

        eggTitle: '0. Яйцо (2–6 лет)',
        egg1: 'Развитие глубоководной виверны в яйце занимает от двух до шести лет. Продолжительность этого периода зависит от наследственных особенностей и условий, в которых созревает яйцо. Именно на этом этапе морфологическая адаптивность играет особенно важную роль. Под влиянием окружающей среды формируются окрас детёныша, пропорции его тела и другие анатомические особенности.',
        egg2: 'К моменту вылупления детёныш уже способен самостоятельно передвигаться, ориентироваться в воде и искать пищу. Далеко не всегда рядом с ним оказываются родители, поэтому первые дни жизни могут стать серьёзным испытанием.',

        hatchlingTitle: '1. Детёныш (0–20 лет)',
        hatchlingEarlyTitle: 'Раннее детство (0–5 лет)',
        hatchlingEarly: 'С первых дней жизни детёныш начинает активно исследовать окружающий мир. Он совершенствует навыки плавания, поиска пищи, маскировки и укрытия от хищников. В этот период естественный отбор особенно суров, и далеко не все детёныши выживают. У тех, кто растёт в окружении сородичей, формируются первые семейные и дружеские связи. Через игры и наблюдение за взрослыми детёныши приобретают новые навыки.',
        hatchlingMiddleTitle: 'Среднее детство (5–10 лет)',
        hatchlingMiddle: 'Детёныши становятся более самостоятельными и любознательными. Они продолжают изучать окружающий мир, развивают свои природные способности и пробуют себя в различных занятиях. Постепенно у них формируются собственные интересы и предпочтения.',
        hatchlingLateTitle: 'Позднее детство (10–20 лет)',
        hatchlingLate: 'В этом возрасте детёныши начинают лучше понимать устройство окружающего мира и своё место в нём. Те, кто растёт в общинах, принимают более активное участие в их повседневной и культурной жизни. Под влиянием старших поколений и собственного опыта формируются характер, убеждения и представления о мире.',

        adolescentTitle: '2. Подросток (20–45 лет)',
        adolescentEarlyTitle: 'Ранний подростковый возраст (20–30 лет)',
        adolescentEarly: 'Виверна продолжает расти и физически развиваться. Она лучше узнаёт возможности собственного тела, осознаёт свои сильные и слабые стороны. В этом возрасте начинают проявляться стремление к независимости и желание найти своё место в окружающем мире.',
        adolescentMiddleTitle: 'Средний подростковый возраст (30–35 лет)',
        adolescentMiddle: 'Виверна уделяет больше времени развитию навыков, которые могут пригодиться ей во взрослой жизни. В общинах подростки знакомятся с деятельностью различных кланов и постепенно определяются с выбором будущего занятия. Этот период нередко сопровождается внутренними противоречиями, поиском собственных интересов и переосмыслением взглядов на мир.',
        adolescentLateTitle: 'Поздний подростковый возраст (35–45 лет)',
        adolescentLate: 'К концу подросткового периода виверна становится эмоционально более зрелой и самостоятельной. Она всё активнее участвует в жизни общины и учится нести ответственность за собственные решения. На этот возраст также приходятся два важных культурных события: обретение Истинного имени и прохождение инициации «Подводный вдох». Эти традиции существуют внутри общин, поэтому виверны, живущие в одиночестве, могут не проходить ни одного из этих этапов.',

        youngTitle: '3. Юный взрослый (45–70 лет)',
        youngEarlyTitle: 'Начало юной взрослости (45–60 лет)',
        youngEarly: 'В этот период происходит наиболее заметный скачок роста. Тело виверны приобретает взрослые пропорции, увеличивается физическая сила и выносливость. В этом же возрасте наступает половое созревание. Виверна становится более независимой, лучше понимает свои возможности и ограничения. У неё появляется первый опыт любовных отношений и возможность создать Связь с другой виверной.',
        youngLateTitle: 'Завершение юной взрослости (60–70 лет)',
        youngLate: 'К концу этого периода виверна, как правило, уже обладает достаточным жизненным опытом и развитыми навыками для самостоятельной жизни. В общине она занимает более уверенное положение среди сородичей. У тех, кто решил создать семью, могут появиться первые детёныши. Вместе с этим в жизнь виверны приходят новые заботы и родительские обязанности.',

        adultTitle: '4. Взрослый (70–100 лет)',
        adultEarlyTitle: 'Ранний взрослый возраст (70–85 лет)',
        adultEarly: 'К этому возрасту виверна, как правило, обладает значительным жизненным опытом и хорошо знает свои физические возможности. Она продолжает совершенствовать приобретённые навыки и осваивать новые. В общине взрослые виверны принимают активное участие в повседневной жизни и решении общих вопросов. Те, кто обзавёлся семьёй, занимаются воспитанием потомства и укреплением семейных связей.',
        adultLateTitle: 'Поздний взрослый возраст (85–100 лет)',
        adultLate: 'Накопленный опыт позволяет виверне не только успешно справляться со своими обязанностями, но и обучать младшее поколение. Некоторые особи приобретают особое уважение среди сородичей и становятся наставниками. В этом возрасте виверны могут уделять больше внимания осмыслению прожитых лет, собственных решений и жизненных убеждений.',

        matureTitle: '5. Глубоко взрослый (100–135 лет)',
        mature1Title: 'Первая ступень глубокой взрослости (100–115 лет)',
        mature1: 'К этому возрасту многие виверны достигают высокого уровня мастерства в избранном деле. Благодаря многолетнему опыту они пользуются уважением среди сородичей, а некоторые удостаиваются почётных званий.',
        mature2Title: 'Вторая ступень глубокой взрослости (115–125 лет)',
        mature2: 'Виверны всё чаще делятся накопленными знаниями с младшими поколениями, принимают участие в их обучении и воспитании. При этом они сами продолжают осваивать новые навыки и развивать свои способности.',
        mature3Title: 'Третья ступень глубокой взрослости (125–135 лет)',
        mature3: 'В этот период особое значение приобретает передача наследия. Оно может выражаться в сохранении семейных традиций, обучении ремеслу или передаче знаний об истории своего народа. Многолетний жизненный опыт позволяет таким вивернам давать советы сородичам и помогать им в решении сложных вопросов.',

        elderTitle: '6. Пожилой (135–170 лет)',
        elderEarlyTitle: 'Ранний пожилой возраст (135–160 лет)',
        elderEarly: 'По мере старения рост виверны замедляется, а физическая сила и выносливость постепенно снижаются. Повседневные занятия могут требовать больше усилий, поэтому некоторые виверны сокращают свою активную деятельность. В этот период многие переосмысливают прожитую жизнь, свои достижения и ошибки. Они уделяют больше внимания духовным вопросам, близким и передаче накопленного опыта.',
        elderLateTitle: 'Поздний пожилой возраст (160–170 лет)',
        elderLate: 'Физические возможности виверны продолжают угасать. Она может всё чаще нуждаться в помощи сородичей и постепенно отказываться от привычных обязанностей. Несмотря на это, пожилые виверны остаются важными членами общин. Их знания, жизненный опыт и воспоминания о прошлом особенно ценны для младших поколений.',

        wardenTitle: '7. Великий страж (свыше 170 лет)',
        warden1: 'Великими стражами называют виверн, чей возраст превышает среднюю продолжительность жизни вида. До столь преклонных лет доживают немногие, поэтому встреча с Великим стражем считается большой удачей.',
        warden2: 'Несмотря на постепенное физическое угасание, такие виверны обладают огромным жизненным опытом и пользуются особым уважением среди сородичей. Они могут становиться духовными наставниками, обучать младшие поколения и помогать общинам своими знаниями. Многие Великие стражи постепенно отходят от активной деятельности, посвящая оставшиеся годы передаче опыта, размышлениям и покою.',

        patriarchTitle: '8. Древний патриарх (свыше 200 лет)',
        patriarch1: 'Древний патриарх — почётное звание, которого могут удостоиться виверны, прожившие более двух столетий. Такие долгожители встречаются крайне редко, а некоторые из них ещё при жизни становятся легендами подводного мира.',
        patriarch2: 'Древние патриархи являются живыми свидетелями минувших эпох. Их воспоминания могут хранить сведения о событиях, традициях и обычаях, давно забытых младшими поколениями. Среди сородичей они пользуются глубоким уважением и почитаются как символы мудрости. Многие из них ведут уединённый образ жизни, проводя оставшиеся годы в покое.',

        conclusion: 'Жизнь глубоководной виверны — это последовательность стадий взросления, каждая из которых сопровождается физическими изменениями и приобретением новых навыков. От любознательных детёнышей до древних старейшин — виверны играют важные роли в обществе себе подобных.',
        moreInfo: 'Больше о создании семьи и её месте в обществе виверн — в статье [[«Размножение и семья»]].',

        exploreTitle: 'Исследуйте мир виверн',
        exploreText: 'Узнайте больше о жизни, культуре и особенностях глубоководных виверн. Изучите их общины, кланы, традиции и многое другое в других статьях нашего проекта.',
        backButton: 'Категории',
    },
    en: {
        title: 'Growth Stages and Maturity',
        intro1: 'The average lifespan of a deep sea wyvern is about 170 years. During this time, it goes through several stages of growing up, each bringing physical changes, new skills and more life experience.',
        intro2: 'Wyverns keep growing throughout their lives. The biggest growth spurt happens in young adulthood, and closer to old age the process slowly winds down. Still, you cannot always tell a wyvern’s age by its looks. For example, at the time of his story Altumar is a young adult, but because of his large size he is easily mistaken for an older wyvern.',
        intro3: 'The age ranges in this article are approximate. How fast a wyvern develops, both physically and mentally, depends largely on its individual body, living conditions and surroundings.',

        stage0: '0. Egg: develops for 2 to 6 years',
        stage1: '1. Hatchling: 0–20 years',
        stage2: '2. Adolescent: 20–45 years',
        stage3: '3. Young Adult: 45–70 years',
        stage4: '4. Adult: 70–100 years',
        stage5: '5. Mature Adult: 100–135 years',
        stage6: '6. Elder: 135–170 years',
        stage7: '7. Great Warden: over 170 years',
        stage8: '8. Ancient Patriarch: over 200 years',

        eggTitle: '0. Egg (2–6 Years)',
        egg1: 'A deep sea wyvern develops inside the egg for two to six years. How long this takes depends on inherited traits and on the conditions in which the egg matures. This is the stage where morphological adaptability matters most: the environment shapes the young wyvern’s coloration, body proportions and other anatomical features.',
        egg2: 'By the time it hatches, the young wyvern can already move on its own, find its way in the water and look for food. Its parents are not always nearby, so the first days of life can be a real test.',

        hatchlingTitle: '1. Hatchling (0–20 Years)',
        hatchlingEarlyTitle: 'Early Childhood (0–5 years)',
        hatchlingEarly: 'From its first days, a hatchling actively explores the world around it. It improves its skills in swimming, finding food, camouflage and hiding from predators. Natural selection is especially harsh at this age, and not all hatchlings survive. Those who grow up among their kin form their first family bonds and friendships. Through play and by watching adults, hatchlings learn new skills.',
        hatchlingMiddleTitle: 'Middle Childhood (5–10 years)',
        hatchlingMiddle: 'Hatchlings become more independent and curious. They keep exploring the world, develop their natural abilities and try out different activities. Little by little, they discover their own interests and preferences.',
        hatchlingLateTitle: 'Late Childhood (10–20 years)',
        hatchlingLate: 'At this age, hatchlings begin to better understand how the world works and where they fit in it. Those who grow up in communities take a more active part in everyday and cultural life. Shaped by older generations and their own experience, they develop their character, beliefs and view of the world.',

        adolescentTitle: '2. Adolescent (20–45 Years)',
        adolescentEarlyTitle: 'Early Adolescence (20–30 years)',
        adolescentEarly: 'The wyvern keeps growing and developing physically. It learns more about what its body can do and becomes aware of its strengths and weaknesses. At this age, a desire for independence and a wish to find its place in the world begin to show.',
        adolescentMiddleTitle: 'Middle Adolescence (30–35 years)',
        adolescentMiddle: 'The wyvern spends more time developing skills that may be useful in adult life. In communities, adolescents get to know the work of different clans and gradually choose their future occupation. This period often comes with inner conflicts, a search for their own interests and a rethinking of their views on the world.',
        adolescentLateTitle: 'Late Adolescence (35–45 years)',
        adolescentLate: 'By the end of adolescence, the wyvern becomes more emotionally mature and independent. It takes a more active part in community life and learns to take responsibility for its own decisions. Two important cultural events also happen at this age: receiving a [[Soul Name]] and going through the “Underwater Breath” initiation. These traditions exist within communities, so wyverns who live alone may never go through either of them.',

        youngTitle: '3. Young Adult (45–70 Years)',
        youngEarlyTitle: 'Early Young Adulthood (45–60 years)',
        youngEarly: 'This is when the most noticeable growth spurt happens. The wyvern’s body takes on adult proportions, and its strength and stamina increase. Wyverns also reach sexual maturity at this age. They become more independent and better understand their abilities and limits. They have their first romantic experiences and can form a [[Relation]] with another wyvern.',
        youngLateTitle: 'Late Young Adulthood (60–70 years)',
        youngLate: 'By the end of this period, a wyvern usually has enough life experience and well-developed skills to live on its own. In the community, it holds a more confident position among its kin. Those who have decided to start a family may have their first hatchlings, and with them come new worries and parental duties.',

        adultTitle: '4. Adult (70–100 Years)',
        adultEarlyTitle: 'Early Adulthood (70–85 years)',
        adultEarly: 'By this age, a wyvern usually has a lot of life experience and knows its physical abilities well. It keeps improving the skills it has and learning new ones. In the community, adult wyverns take an active part in everyday life and in solving shared problems. Those with families raise their young and strengthen family ties.',
        adultLateTitle: 'Late Adulthood (85–100 years)',
        adultLate: 'Its experience lets a wyvern not only handle its own duties well, but also teach the younger generation. Some earn special respect among their kin and become mentors. At this age, wyverns may spend more time reflecting on the years they have lived, the choices they have made and their beliefs.',

        matureTitle: '5. Mature Adult (100–135 Years)',
        mature1Title: 'First Stage of Maturity (100–115 years)',
        mature1: 'By this age, many wyverns reach a high level of mastery in their chosen work. Thanks to years of experience, they are respected by their kin, and some receive honorary titles.',
        mature2Title: 'Second Stage of Maturity (115–125 years)',
        mature2: 'Wyverns share what they know with younger generations more and more often and take part in teaching and raising them. At the same time, they keep learning new skills and developing their own abilities.',
        mature3Title: 'Third Stage of Maturity (125–135 years)',
        mature3: 'In this period, passing on a legacy becomes especially important. It can mean keeping family traditions alive, teaching a craft or passing on knowledge about the history of their people. With so many years of experience, these wyverns can give advice to their kin and help them with difficult questions.',

        elderTitle: '6. Elder (135–170 Years)',
        elderEarlyTitle: 'Early Old Age (135–160 years)',
        elderEarly: 'As a wyvern ages, its growth slows down, and its strength and stamina gradually decline. Everyday tasks may take more effort, so some wyverns become less active. During this period, many look back on the life they have lived, their achievements and their mistakes. They pay more attention to spiritual matters, their loved ones and passing on their experience.',
        elderLateTitle: 'Late Old Age (160–170 years)',
        elderLate: 'The wyvern’s physical abilities keep fading. It may need more and more help from its kin and gradually give up its usual duties. Even so, elderly wyverns remain important members of their communities. Their knowledge, life experience and memories of the past are especially valuable to younger generations.',

        wardenTitle: '7. Great Warden (Over 170 Years)',
        warden1: 'Great Wardens are wyverns who have lived longer than the average lifespan of their species. Few reach such an advanced age, so meeting a Great Warden is considered great luck.',
        warden2: 'Although their bodies slowly weaken, these wyverns have enormous life experience and are deeply respected by their kin. They may become spiritual mentors, teach younger generations and help communities with their knowledge. Many Great Wardens gradually step away from active life and spend their remaining years passing on their experience, reflecting and resting.',

        patriarchTitle: '8. Ancient Patriarch (Over 200 Years)',
        patriarch1: 'Ancient Patriarch is an honorary title that wyverns who have lived for more than two centuries can receive. Such long-lived wyverns are extremely rare, and some of them become legends of the underwater world in their own lifetime.',
        patriarch2: 'Ancient Patriarchs are living witnesses of past eras. Their memories may hold knowledge of events, traditions and customs long forgotten by younger generations. Their kin hold them in deep respect and honor them as symbols of wisdom. Many of them live in solitude, spending their remaining years in peace.',

        conclusion: 'The life of a deep sea wyvern is a series of growth stages, each bringing physical changes and new skills. From curious hatchlings to ancient elders, wyverns play important roles in their society.',
        moreInfo: 'You can read more about starting a family and its place in wyvern society in the article [[“Reproduction and Family”]].',

        exploreTitle: 'Explore the World of Wyverns',
        exploreText: 'Learn more about the life, culture and traits of deep sea wyverns. Discover their communities, clans, traditions and much more in the other articles of the project.',
        backButton: 'Back to Articles',
    },
};
