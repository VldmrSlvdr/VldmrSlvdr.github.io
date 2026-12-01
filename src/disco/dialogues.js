// Disco Elysium-inspired Interactive Dialogue Trees & Skill Voices (EN / JP / CN)

export const SKILL_META = {
    inland: {
        color: '#a982d9',
        en: 'INLAND EMPIRE',
        jp: '内陸帝国',
        cn: '内陆帝国',
    },
    encyclopedia: {
        color: '#5fa8d3',
        en: 'ENCYCLOPEDIA',
        jp: '百科事典',
        cn: '百科全书',
    },
    conceptualization: {
        color: '#5fa8d3',
        en: 'CONCEPTUALIZATION',
        jp: '概念化',
        cn: '概念化',
    },
    logic: {
        color: '#5fa8d3',
        en: 'LOGIC',
        jp: '論理学',
        cn: '逻辑思维',
    },
    electrochemistry: {
        color: '#cf5c55',
        en: 'ELECTROCHEMISTRY',
        jp: '電気化学',
        cn: '电化学',
    },
    shivers: {
        color: '#cf5c55',
        en: 'SHIVERS',
        jp: '戦慄',
        cn: '战栗',
    },
    perception: {
        color: '#e0a446',
        en: 'PERCEPTION',
        jp: '知覚',
        cn: '知觉',
    },
    interfacing: {
        color: '#e0a446',
        en: 'INTERFACING',
        jp: 'インターフェース',
        cn: '交互接口',
    },
    necktie: {
        color: '#e85d56',
        en: 'UNRULY NECKTIE',
        jp: 'うるさいネクタイ',
        cn: '躁动领带',
    },
    objecta: {
        color: '#f6d870',
        en: 'OBJECT a',
        jp: '対象 a',
        cn: '对象 a',
    },
};

export const DIALOGUES = {
    cat: {
        icon: '🐱',
        orbColor: '#a982d9',
        title: { en: 'THE LIBRARY CAT', jp: '図書館の猫', cn: '图书馆的猫' },
        sub: { en: 'TUXEDO FELINE · PONDSIDE', jp: 'ハチワレ猫・池のほとり', cn: '奶牛猫 · 锦鲤池畔' },
        opening: [
            {
                speaker: 'narrator',
                en: 'A remarkably composed tuxedo cat sits beside the Koi Pond, watching your pixel boots with mild academic skepticism.',
                jp: '池のほとりに、驚くほど落ち着いたハチワレ猫が座っている。あなたの足元を、わずかな学術的懐疑の目で見つめている。',
                cn: '一只异常沉着的奶牛猫端坐在锦鲤池畔，用略带学术审视的目光打量着你的像素靴子。',
            },
            {
                speaker: 'inland',
                en: 'It has read all thirty-eight of your presentations. It finds the topology compelling, though it prefers naps.',
                jp: 'この猫はあなたの全38件の発表を読み終えている。位相空間の議論には納得しているが、昼寝のほうが好きらしい。',
                cn: '它已经通读了你全部三十八篇论文与发表。它认为拓扑结构很有说服力，不过它还是更偏爱午睡。',
            },
        ],
        choices: [
            {
                id: 'pet',
                label: { en: 'Scratch gently behind its ears.', jp: '耳の後ろを優しくなでる。', cn: '轻轻挠一挠它的耳后。' },
                action: 'petCat',
                reply: [
                    {
                        speaker: 'narrator',
                        en: 'The cat closes its eyes into two crisp horizontal pixels. A low resonant purr vibrates across the flagstones.',
                        jp: '猫は目を二本のくっきりしたピクセル線に細めた。低く心地よいゴロゴロ音が石畳に響く。',
                        cn: '小猫把眼睛眯成两道利落的像素横线，一阵低沉共鸣的呼噜声在石板地上荡开。',
                    },
                    {
                        speaker: 'electrochemistry',
                        en: 'Serotonin levels rising. Keep petting.',
                        jp: 'セロトニン値が上昇中。そのままなで続けよう。',
                        cn: '血清素水平正在攀升。继续撸它。',
                    },
                ],
            },
            {
                id: 'ask-stats',
                skill: 'inland',
                dc: 8,
                label: { en: 'Ask the cat whether the universe is a normal distribution.', jp: '宇宙は正規分布に従うか、猫に尋ねてみる。', cn: '问问小猫：宇宙是否服从正态分布？' },
                action: 'petCat',
                successReply: [
                    {
                        speaker: 'inland',
                        en: 'The cat flicks its tail once—a crisp sine wave. "Only in textbooks," it seems to say. "Out here, everything has heavy tails."',
                        jp: '猫は尻尾を一度だけ揺らした。「教科書の中だけだ」と語っているようだ。「現実の世界は、もっと裾の重い分布をしている。」',
                        cn: '小猫轻轻甩了一下尾巴——一道利落的正弦波。“只有在教科书里才是，”它仿佛在说，“在真实世界里，一切都是厚尾分布。”',
                    },
                ],
                failReply: [
                    {
                        speaker: 'logic',
                        en: 'It yawns widely and refuses to reject the null hypothesis.',
                        jp: '大きなあくびをして、帰無仮説の棄却を拒否した。',
                        cn: '它打了个大大的哈欠，拒绝拒绝原假设。',
                    },
                ],
            },
            {
                id: 'inspect-bowl',
                skill: 'perception',
                label: { en: 'Look closely at the moss beside its paws.', jp: '前足のそばの苔をよく観察する。', cn: '仔细观察它爪子旁边的青苔。' },
                reply: [
                    {
                        speaker: 'perception',
                        en: 'Tiny chalk marks on the stone: p < 0.001, and a miniature sketch of a torus. Someone else has been thinking here.',
                        jp: '石の隅に小さなチョークの跡がある。「p < 0.001」と、小さなトーラスの図。ここでもう一人、誰かが思索していたようだ。',
                        cn: '石板角落留着细小的粉笔痕迹：p < 0.001，以及一个微缩环面草图。曾有另一个思考者在这里停留。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Leave it to its meditations. [Leave.]', jp: '瞑想の邪魔をせず立ち去る。', cn: '不打扰它冥想了。[离开]' } },
        ],
    },

    kineema: {
        icon: '🚗',
        orbColor: '#e0a446',
        title: { en: 'MOTOR-COUPE "KINEMA-7"', jp: 'モータークーペ「キネマ7号」', cn: '「基内马-7」复古轿跑' },
        sub: { en: 'AMBER-OCHRE TOURING CARRIAGE', jp: '黄土色のレトロ自動車', cn: '赭石色复古机动马车' },
        opening: [
            {
                speaker: 'narrator',
                en: 'A weathered ochre-and-slate motor carriage rests at the garden overlook. Its chrome antenna hums faintly against the mist.',
                jp: '風化した黄土色とスレート色の自動車が、ガーデンの見晴らし台に停まっている。霧の中でクロームのアンテナがかすかに唸っている。',
                cn: '一辆饱经风霜的赭石与青灰双色机动马车停靠在花园观景台边，镀铬天线在薄雾中微微低鸣。',
            },
            {
                speaker: 'interfacing',
                en: 'Solid torque. A shortwave transceiver is bolted directly under the glove compartment.',
                jp: '頑丈なトルクだ。グローブボックスの下に短波トランシーバーが直付けされている。',
                cn: '扭矩扎实。手套箱下方直接铆接着一台短波收发机。',
            },
        ],
        choices: [
            {
                id: 'radio',
                skill: 'interfacing',
                label: { en: 'Tune the dashboard shortwave radio.', jp: 'ダッシュボードの短波ラジオを合わせる。', cn: '调谐仪表盘上的短波收音机。' },
                action: 'kineemaRadio',
                reply: [
                    {
                        speaker: 'interfacing',
                        en: 'Through a wash of warm static, a melancholic brass-and-synth chord drifts across the courtyard.',
                        jp: '温かいノイズの向こうから、物憂げなブラスとシンセの和音が中庭に流れ出す。',
                        cn: '穿过一阵温热的静电噪音，一段忧郁的铜管与合成器和弦飘荡在庭院上空。',
                    },
                    {
                        speaker: 'shivers',
                        en: 'Far to the east, commuter trains glide over the Sumida River. Somewhere, a Python training loop finishes epoch 100.',
                        jp: '遥か東では、通勤電車が隅田川を渡っていく。どこかの研究室で、Pythonの学習ループが100エポック目を終えた。',
                        cn: '在遥远的东方，通勤电车正滑过隅田川；某间深夜实验室里，一段 Python 训练循环刚刚跑完第 100 个 epoch。',
                    },
                ],
            },
            {
                id: 'honk',
                skill: 'electrochemistry',
                label: { en: 'Press the horn. Just once.', jp: 'クラクションを一度だけ鳴らしてみる。', cn: '按一下喇叭，就一下。' },
                action: 'kineemaHonk',
                reply: [
                    {
                        speaker: 'narrator',
                        en: 'BEEP—HONK! A resonant acoustic wave rattles the nearby data cubes and makes two sakura trees tremble.',
                        jp: 'プァーン！響き渡る音が近くのデータキューブを揺らし、二本の木々を震わせた。',
                        cn: '嘀——叭！洪亮的声波震得附近的数据方块微微颤动，连树梢也落下几点像素微尘。',
                    },
                ],
            },
            {
                id: 'shivers-hood',
                skill: 'shivers',
                dc: 9,
                label: { en: 'Place your paw on the cool steel hood and listen to the city.', jp: '冷たいボンネットに手を置き、街の気配を聴く。', cn: '将爪子轻放在微凉的引擎盖上，聆听城市的脉动。' },
                successReply: [
                    {
                        speaker: 'shivers',
                        en: 'Cold rain over Hachioji. Warm vending-machine light in Katsushika. Hospital CT point clouds spinning silently in Itabashi. Every node is connected.',
                        jp: '八王子の冷たい雨。葛飾の自販機の温かい光。板橋で静かに回転する医療CT点群。すべてのノードは繋がっている。',
                        cn: '八王子的微雨，葛饰区自动贩卖机的暖光，板桥静静旋转的医学 CT 点云——所有节点都彼此相连。',
                    },
                ],
                failReply: [
                    {
                        speaker: 'shivers',
                        en: 'Only the wind across the grass and the quiet hum of your own machine.',
                        jp: 'ただ草むらを渡る風と、機械の静かな唸りだけが聞こえる。',
                        cn: '耳边只有掠过草坪的风声，以及机器低沉的嗡鸣。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Step away from the motor carriage. [Leave.]', jp: '車から離れる。', cn: '离开机动马车。[离开]' } },
        ],
    },

    phasmid: {
        icon: '🌿',
        orbColor: '#8ce673',
        title: { en: 'THE INSULAR REED-WALKER', jp: '水辺の葦の精霊虫', cn: '孤岛芦苇行者' },
        sub: { en: 'PHANTOM STICK-CREATURE · POND REEDS', jp: '擬態する未確認生物・池の葦むら', cn: '拟态神秘生物 · 池畔芦苇丛' },
        opening: [
            {
                speaker: 'perception',
                en: 'Wait—those reeds beside the Koi Pond are breathing. Slender ivory-and-moss limbs sway in deliberate stillness.',
                jp: '待って——池のほとりの葦が呼吸している。象牙色と苔色の細い肢が、静謐なリズムで揺れている。',
                cn: '等等——锦鲤池畔的那丛芦苇正在呼吸。象牙与苔绿交织的纤细节肢在寂静中轻轻摇曳。',
            },
            {
                speaker: 'inland',
                en: 'A miracle of camouflage. You almost walked past it, like everyone else does.',
                jp: '擬態の奇跡だ。他の誰もがそうするように、もう少しで見過ごすところだった。',
                cn: '伪装的奇迹。就像大多数路过的人一样，你差一点就与它擦肩而过。',
            },
        ],
        choices: [
            {
                id: 'approach',
                skill: 'inland',
                dc: 9,
                label: { en: 'Stand very still and greet the reed-creature.', jp: '息を潜めて静止し、そっと挨拶を交わす。', cn: '屏息驻足，轻声向芦苇生灵致意。' },
                action: 'phasmidGlow',
                successReply: [
                    {
                        speaker: 'inland',
                        en: 'It tilts its impossibly delicate head. "I exist," the shimmer in the reeds whispers. "Thank you for looking closely enough to notice."',
                        jp: '驚くほど繊細な頭がわずかに傾く。「私はここにいる」と葦の揺らぎが囁く。「気づくほど丁寧に見つめてくれてありがとう。」',
                        cn: '它微微偏过纤细得不可思议的头颅。芦苇间的微光仿佛在低语：“我真实存在。谢谢你愿意如此专注地注视。”',
                    },
                ],
                failReply: [
                    {
                        speaker: 'perception',
                        en: 'For a second it blurs back into ordinary green reeds—yet you know what you saw.',
                        jp: '一瞬だけ普通の緑の葦に溶け込んだ——それでも、確かに見たことは分かっている。',
                        cn: '有那么一瞬间它又融入了寻常的绿色芦苇——但你确信自己方才亲眼所见。',
                    },
                ],
            },
            {
                id: 'record',
                skill: 'encyclopedia',
                label: { en: 'Record its sighting in your field notebook.', jp: 'フィールドノートに目撃記録を残す。', cn: '在田野笔记中记下这次目击。' },
                action: 'phasmidGlow',
                reply: [
                    {
                        speaker: 'encyclopedia',
                        en: 'Entry logged: Specimen exhibits near-perfect perceptual blending against high-dimensional background noise. Recommend further observation.',
                        jp: '記録完了：標本は高次元背景ノイズに対してほぼ完全な知覚的同化を示す。継続観察を推奨。',
                        cn: '已记录：标本在高维背景噪声中展现出近乎完美的知觉融合能力。建议持续观察。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Step back quietly. [Leave.]', jp: '静かに後ずさる。', cn: '悄然退后。[离开]' } },
        ],
    },

    discoPost: {
        icon: '🪩',
        orbColor: '#cf5c55',
        title: { en: 'DISCO BALL & UNRULY NECKTIE', jp: 'ミラーボールとうるさいネクタイ', cn: '迪斯科球与躁动领带' },
        sub: { en: 'CENTRAL PLAZA TOTEM', jp: '中央広場のトーテム', cn: '中央广场图腾' },
        opening: [
            {
                speaker: 'narrator',
                en: 'Suspended from a crooked iron bracket, a faceted mirror disco ball spins slowly above a wildly patterned crimson-and-ochre necktie.',
                jp: '曲がった鉄の腕木から吊るされたミラーボールが、派手な深紅と黄土色のネクタイの上でゆっくり回っている。',
                cn: '一根略微弯曲的铁支架上悬着一颗多面镜迪斯科球，在一条花纹张狂的绯红赭石领带上方缓缓旋转。',
            },
            {
                speaker: 'necktie',
                en: '"BRATAN! Don\'t just stare at your citations! Spin the ball! Feel the rhythm of the data!"',
                jp: '「ブラタン！論文リストばかり眺めてないで、ボールを回せよ！データのリズムを感じるんだ！」',
                cn: '“老兄！别光盯着参考文献列表啦！转起迪斯科球，感受数据的律动吧！”',
            },
        ],
        choices: [
            {
                id: 'spin',
                skill: 'conceptualization',
                label: { en: 'Give the mirror disco ball a firm spin.', jp: 'ミラーボールを勢いよく回す。', cn: '用力拨动迪斯科镜球。' },
                action: 'discoSpin',
                reply: [
                    {
                        speaker: 'conceptualization',
                        en: 'A constellation of ochre, ivory, and matcha light-pixels scatters across the dark flagstones. For three seconds, academia is pure disco.',
                        jp: '黄土色・象牙色・抹茶色の光の粒が石畳に降り注ぐ。三秒間だけ、アカデミアは純粋なディスコになる。',
                        cn: '赭石、象牙与抹茶色的像素光斑洒满石板广场。在这三秒钟里，学术界就是纯粹的迪斯科。',
                    },
                ],
            },
            {
                id: 'listen-tie',
                skill: 'electrochemistry',
                label: { en: 'Ask the necktie for career advice.', jp: 'ネクタイにキャリア相談をしてみる。', cn: '向恐怖领带请教职业建议。' },
                action: 'discoSpin',
                reply: [
                    {
                        speaker: 'necktie',
                        en: '"Drink more coffee, build stranger visualizations, and never—NEVER—make a boring white-background homepage again!"',
                        jp: '「もっとコーヒーを飲め、もっと奇妙な可視化を作れ、そして二度と退屈な白背景ホームページを作るな！」',
                        cn: '“多喝咖啡，做出更奇异的数据可视化，而且永远——永远——不要再做无聊的白底主页！”',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Back away slowly from the necktie. [Leave.]', jp: 'ネクタイからそっと距離を取る。', cn: '默默远离这条领带。[离开]' } },
        ],
    },

    coffee: {
        icon: '☕',
        orbColor: '#cf5c55',
        title: { en: 'FRIT-8 ESPRESSO KIOSK', jp: 'FRIT-8 エスプレッソ自販機', cn: 'FRIT-8 浓缩咖啡机' },
        sub: { en: 'CAFFEINE DISPENSER · PLAZA WEST', jp: 'カフェイン補給装置・広場西', cn: '咖啡因补给站 · 广场西侧' },
        opening: [
            {
                speaker: 'narrator',
                en: 'A boxy Tokyo-meets-harbor-dusk vending machine glowing warmly in the mist. Rows of tiny aluminum espresso cans hum behind fogged glass.',
                jp: '霧の中で温かく光る自販機。曇ったガラスの向こうで、小さなエスプレッソ缶が静かに唸っている。',
                cn: '一台在薄雾中泛着暖光的自动贩卖机，起雾的玻璃后排列着嗡嗡作响的铝制浓缩咖啡罐。',
            },
            {
                speaker: 'electrochemistry',
                en: 'You know what that little green button does. Press it.',
                jp: 'あの緑のボタンが何をもたらすか知っているはずだ。押すんだ。',
                cn: '你知道那个绿色小按钮会带来什么。按下去。',
            },
        ],
        choices: [
            {
                id: 'brew',
                skill: 'electrochemistry',
                label: { en: 'Brew a hot double espresso. (+Speed Boost)', jp: '熱いダブルエスプレッソを淹れる。（+速度UP）', cn: '来一杯热双份浓缩。（+移速加成）' },
                action: 'brewCoffee',
                reply: [
                    {
                        speaker: 'electrochemistry',
                        en: 'CLUNK—HISS! Liquid clarity hits your bloodstream. Your pixel bear sprints noticeably faster.',
                        jp: 'ガチャン、シューッ！液体の明晰さが駆け巡る。ピクセル熊の足取りが明らかに軽くなった。',
                        cn: '哐当——嘶！液态清醒涌入神经回路，像素熊的步伐明显加快了。',
                    },
                ],
            },
            {
                id: 'ratio',
                skill: 'logic',
                label: { en: 'Calculate the caffeine-to-manuscript ratio.', jp: 'カフェイン対論文執筆比率を計算する。', cn: '计算咖啡因与论文产出的转化比。' },
                reply: [
                    {
                        speaker: 'logic',
                        en: 'Empirically speaking, the relationship is non-linear: peak insight occurs around cup #2, followed by philosophical tangents at cup #4.',
                        jp: '経験的に両者の関係は非線形だ。2杯目で洞察がピークに達し、4杯目あたりから哲学的脱線が始まる。',
                        cn: '经验上二者呈非线性关系：第 2 杯达到洞察峰值，第 4 杯开始进入哲学发散区间。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Step away. [Leave.]', jp: '離れる。', cn: '离开。[离开]' } },
        ],
    },

    orrery: {
        icon: '⚙️',
        orbColor: '#5fa8d3',
        title: { en: 'CELESTIAL MACHINE ORRERY', jp: '天体機械オラリー', cn: '天体机械仪' },
        sub: { en: 'PLAZA CENTERPIECE · ATMOSPHERE DIAL', jp: '広場中央・大気切替装置', cn: '广场核心 · 氛围调节装置' },
        opening: [
            {
                speaker: 'narrator',
                en: 'Concentric brass rings revolve smoothly around a stippled celestial core, casting geometric shadows onto the compass stones.',
                jp: '同心円状の真鍮リングが、点描の天体コアの周りを滑らかに回転し、羅針盤の石畳に幾何学的な影を落としている。',
                cn: '同心黄铜轨道环绕着点画天体核心平稳旋转，在罗盘石板上投下几何光影。',
            },
            {
                speaker: 'conceptualization',
                en: 'Rotating the outer bezel shifts the light of the entire world—from harbor-mist dusk to ivory woodcut parchment.',
                jp: '外輪を回せば、世界全体の光が切り替わる——港霧の黄昏から、象牙色の版画紙へ。',
                cn: '转动外圈刻度，整座花园的光影随之流转——从港湾薄雾的暮色切换到象牙羊皮版画。',
            },
        ],
        choices: [
            {
                id: 'cycle-theme',
                skill: 'conceptualization',
                label: { en: 'Turn the brass astrolabe ring. (Switch World Theme)', jp: '真鍮のアストロラーベを回す。（世界テーマ切替）', cn: '转动黄铜星盘环。（切换世界主题）' },
                action: 'cycleTheme',
                reply: [
                    {
                        speaker: 'conceptualization',
                        en: 'A crisp mechanical click echoes across the plaza. The sky, brushwork, and atmosphere recalibrate.',
                        jp: '澄んだ機械音が広場に響き渡り、空と筆致と大気が再調律された。',
                        cn: '一声清脆的机械咔嗒回荡广场，天色、笔触与光影重新校准。',
                    },
                ],
            },
            {
                id: 'plaque',
                skill: 'encyclopedia',
                label: { en: 'Read the engraved brass plaque.', jp: '真鍮の銘板を読む。', cn: '阅读底座上的黄铜铭牌。' },
                reply: [
                    {
                        speaker: 'encyclopedia',
                        en: '“Everything is a machine. Celestial machines, the stars or rainbows in the sky, alpine machine—all of them connected to those of his body.” — Gilles Deleuze & Félix Guattari, Anti-Oedipus (1972).',
                        jp: '「すべては機械である。天体機械、空の星や虹、アルプスの機械――それらすべてが彼の身体の機械に接続されている。」―― G. ドゥルーズ & F. ガタリ『アンチ・オイディプス』(1972)。',
                        cn: '“一切皆是机器：天体机器、空中的星辰或彩虹、高山机器——它们全都与他的身体机器相连。”——吉尔·德勒兹 & 菲利克斯·加塔利《反俄狄浦斯》(1972)。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Step back from the orrery. [Leave.]', jp: 'オラリーから離れる。', cn: '退离天体仪。[离开]' } },
        ],
    },

    portal: {
        icon: '⚙️',
        orbColor: '#5fa8d3',
        title: { en: 'CLOCKWORK MACHINE PORTAL', jp: '歯車機械ポータル', cn: '发条机械门户' },
        sub: { en: 'SOUTH GANTRY · STEAM & TELEMETRY', jp: '南側ガントリー・蒸気とテレメトリ', cn: '南侧龙门架 · 蒸汽与遥测' },
        opening: [
            {
                speaker: 'narrator',
                en: 'Twin steel trusses rise above the plaza entrance. Interlocking brass gears turn steadily while green telemetry bars pulse overhead.',
                jp: '二本の鉄骨トラスが広場入口にそびえ立つ。噛み合う真鍮の歯車が一定のリズムで回り、頭上でテレメトリの波形が脈打っている。',
                cn: '双柱钢铁桁架耸立于广场南端，咬合的黄铜齿轮匀速转动，顶端的点阵遥测波形有节律地脉动着。',
            },
        ],
        choices: [
            {
                id: 'steam',
                skill: 'interfacing',
                label: { en: 'Pull the brass pressure valve. (Vent Steam)', jp: '真鍮の圧力バルブを引く。（蒸気を放出）', cn: '拉下黄铜泄压阀。（释放蒸汽）' },
                action: 'portalSteam',
                reply: [
                    {
                        speaker: 'interfacing',
                        en: 'PSSSHHH! Twin plumes of ivory steam burst from the exhaust stacks into the cool air.',
                        jp: 'プシューッ！二本の排気管から象牙色の蒸気が勢いよく吹き上がった。',
                        cn: '噗嗤——！双排气筒喷出两道象牙色像素蒸汽，融入微凉的空气中。',
                    },
                ],
            },
            {
                id: 'listen',
                skill: 'shivers',
                label: { en: 'Listen closely to the continual whirr of the gears.', jp: '歯車の絶え間ない唸りに耳を澄ます。', cn: '倾听齿轮持续不断的嗡鸣。' },
                reply: [
                    {
                        speaker: 'shivers',
                        en: 'It keeps steady time with your footsteps—a quiet engine linking psychology, topology, and code.',
                        jp: 'あなたの足音と静かに拍子を刻んでいる――心理学と位相幾何学とコードを結ぶ、静かな機関だ。',
                        cn: '它与你的脚步合拍运转——一台连接心理学、拓扑几何与代码的静默引擎。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Walk onward. [Leave.]', jp: '先へ進む。', cn: '继续前行。[离开]' } },
        ],
    },

    cthulhu: {
        icon: '🐙',
        orbColor: '#52ffa8',
        title: { en: 'THE LITTLE CTHULHU', jp: 'ちいさなクトゥルフ', cn: '迷你可爱克苏鲁' },
        sub: { en: 'ELDRITCH CHIBI · SANITY FLUCTUATING', jp: '旧支配者（ちび）・正気度変動中', cn: '古神幼体 · 理智值波动中' },
        opening: [
            {
                speaker: 'narrator',
                en: 'The six-second static tears shut. Sitting damply in your bear paws is a palm-sized emerald octopus-dragon with tiny bat wings, stubby tentacles, and two impossibly shiny round eyes.',
                jp: '6秒間のノイズがすっと収まった。濡れた前足の上には、手のひらサイズの緑のタコ竜がちょこんと座っている。小さなコウモリ羽、短い触手、そして驚くほどキラキラした丸い瞳。',
                cn: '六秒的故障噪点悄然闭合。你湿漉漉的熊掌里正乖巧地坐着一只巴掌大的翡翠色小章鱼龙——长着迷你蝙蝠翅膀、肉嘟嘟的触须，还有两只亮晶晶的大圆眼睛。',
            },
            {
                speaker: 'inland',
                en: 'Ph\'nglui mglw\'nafh... *squeak*. Even ancient cosmic entities appreciate a quiet Japanese koi pond.',
                jp: '「ふんぐるい・むぐるうなふ……きゅぅ。」太古の旧支配者であっても、静かな錦鯉の池は居心地がいいらしい。',
                cn: '“弗格鲁伊·姆格鲁纳夫……啾咪。”哪怕是远古宇宙古神，也会喜欢安静的锦鲤池。',
            },
            {
                speaker: 'logic',
                en: 'Its geometry appears mildly non-Euclidean, yet its cuteness falls at least four standard deviations above the mean.',
                jp: '幾何構造はわずかに非ユークリッド的だが、その可愛さは平均から少なくとも4標準偏差以上外れている。',
                cn: '它的几何构造略显非欧几里得，但其可爱程度至少高于均值四个标准差。',
            },
        ],
        choices: [
            {
                id: 'ask-pond',
                skill: 'inland',
                dc: 8,
                label: { en: 'Ask the tiny elder god what sleeps beneath the Koi Pond.', jp: '池の底に何が眠っているのか、ちいさな旧支配者に尋ねる。', cn: '问问这位迷你古神：锦鲤池底沉睡着什么？' },
                action: 'cthulhuSparkle',
                successReply: [
                    {
                        speaker: 'inland',
                        en: 'It wiggles three tiny tentacles in solemn rhythm. "Sunken R\'lyeh," it squeaks softly, "and also seventeen unfinished Jupyter notebooks from 2021."',
                        jp: '三本の小さな触手を厳かに揺らした。「沈めるルルイエ」とか細い声で鳴く。「それと、2021年の未完のJupyterノートブックが17冊。」',
                        cn: '它庄严地晃了晃三根小触手，软绵绵地啾了一声：“沉没的拉莱耶——以及十七份 2021 年没写完的 Jupyter Notebook。”',
                    },
                ],
                failReply: [
                    {
                        speaker: 'shivers',
                        en: 'It blows a single luminescent bubble that whispers a forgotten p-value and pops.',
                        jp: '光る泡をひとつだけ吹き出した。忘れ去られたp値を囁いて、ぱちんと弾けた。',
                        cn: '它吹出一个发光的小泡泡，低语了一个被遗忘的 p 值后“啵”地破掉了。',
                    },
                ],
            },
            {
                id: 'offer-coffee',
                skill: 'electrochemistry',
                label: { en: 'Offer it a tiny drop of espresso from the kiosk.', jp: 'エスプレッソをほんの一滴おすそ分けする。', cn: '分给它一小滴浓缩咖啡。' },
                action: 'cthulhuCoffee',
                reply: [
                    {
                        speaker: 'electrochemistry',
                        en: 'Its tiny bat wings flap at 60Hz! An eldritch wave of cosmic caffeine surges into you too—your speed spikes!',
                        jp: '小さな羽が60Hzで羽ばたいた！宇宙的カフェインの波動があなたにも流れ込み、移動スピードが急上昇する！',
                        cn: '它的小蝙蝠翅膀以 60Hz 疯狂扑腾！一股宇宙级咖啡因波动同步涌入你的体内——移速飙升！',
                    },
                ],
            },
            {
                id: 'coauthor',
                skill: 'conceptualization',
                label: { en: 'Invite it to co-author a paper on non-Euclidean belief spaces.', jp: '「非ユークリッド信念空間」の共著者に誘ってみる。', cn: '邀请它合著一篇关于《非欧几里得信念空间》的论文。' },
                action: 'cthulhuSparkle',
                reply: [
                    {
                        speaker: 'conceptualization',
                        en: 'It stamps a tiny wet tentacle print onto your field notes. Reviewer #2 will never dare reject this manuscript.',
                        jp: 'フィールドノートに小さな濡れた触手スタンプを押してくれた。査読者2号もこれには文句をつけられまい。',
                        cn: '它在你的笔记上按下一枚湿漉漉的小触手印。审稿人二号绝不敢拒掉这篇稿件。',
                    },
                ],
            },
            { id: 'leave', isLeave: true, label: { en: 'Gently pat its tiny head and let it dive back home. [Leave.]', jp: '小さな頭をそっと撫でて、池へ見送る。', cn: '轻轻摸摸它的小脑袋，送它潜回池底。[离开]' } },
        ],
    },
};

export const FISH_CATEGORIES = {
    fish: { color: '#5fa8d3', icon: '🐟', en: 'AQUATIC', jp: '水棲生物', cn: '水生鱼类' },
    relic: { color: '#d9934c', icon: '⚙️', en: 'MACHINE RELIC', jp: '機械遺物', cn: '机械遗物' },
    academic: { color: '#c4e684', icon: '📊', en: 'ACADEMIC', jp: '学術アイテム', cn: '学术奇物' },
    oddity: { color: '#a982d9', icon: '🎒', en: 'ODDITY', jp: '珍品・雑貨', cn: '奇特杂物' },
    eldritch: { color: '#52ffa8', icon: '🐙', en: 'ELDRITCH', jp: '旧支配者', cn: '不可名状' },
};

export const FISH_CATALOG = [
    // AQUATIC
    {
        id: 'koi', category: 'fish', rarity: 'COMMON', sprite: 'fish', color: '#ffcf70',
        en: 'Golden Pixel Koi', jp: '黄金ピクセル錦鯉', cn: '黄金像素锦鲤',
        desc: {
            en: 'A serene pond dweller glistening with crisp 16-bit scales.',
            jp: 'くっきりしたピクセルの鱗が輝く、穏やかな池の住人。',
            cn: '鳞片闪烁着利落像素光泽的悠闲锦鲤。',
        },
    },
    {
        id: 'carp', category: 'fish', rarity: 'UNCOMMON', sprite: 'fish', color: '#c4e684',
        en: 'Matcha Risograph Carp', jp: '抹茶リソグラフ鯉', cn: '抹茶版画鲤鱼',
        desc: {
            en: 'Its fins carry the exact ink-stipple pattern of a vintage woodcut print.',
            jp: 'ヒレに版画のような点描模様を宿した、抹茶色の鯉。',
            cn: '鱼鳍上印着复古木刻版画点纹的抹茶色鲤鱼。',
        },
    },
    {
        id: 'lanternfish', category: 'fish', rarity: 'UNCOMMON', sprite: 'lantern', color: '#5fa8d3',
        en: 'Harbor-Mist Lanternfish', jp: '港霧の提灯魚', cn: '港雾灯笼鱼',
        desc: {
            en: 'A tiny amber bulb dangles ahead of its snout, cutting through coastal mist.',
            jp: '鼻先の小さな琥珀色の光で、池の霧を照らす深海風の小魚。',
            cn: '鼻尖悬着一盏琥珀微灯，照亮池面薄雾的小鱼。',
        },
    },
    {
        id: 'dna-eel', category: 'fish', rarity: 'RARE', sprite: 'helix', color: '#8ce673',
        en: 'Double-Helix Eel', jp: '二重らせんウナギ', cn: '双螺旋鳗鱼',
        desc: {
            en: 'Swims in twin intertwined sine waves straight out of the lab apparatus.',
            jp: '研究所の装置から抜け出したように、二重らせんを描いて泳ぐ。',
            cn: '宛如从研究所装置中溜出，以双螺旋正弦轨迹游动。',
        },
    },
    {
        id: 'jelly', category: 'fish', rarity: 'EPIC', sprite: 'jelly', color: '#f0e7cf',
        en: 'Celestial Moon Jelly', jp: '天体ムーンクラゲ', cn: '天体月光水母',
        desc: {
            en: 'Translucent ivory bell pulsing softly like the moon orb on the horizon.',
            jp: '地平線の月のように淡く脈打つ、象牙色の半透明なクラゲ。',
            cn: '象牙色半透明伞盖如地平线上的月轮般轻柔脉动。',
        },
    },
    // MACHINE RELICS
    {
        id: 'gear-fish', category: 'relic', rarity: 'RARE', sprite: 'gear', color: '#e0a446',
        en: 'Clockwork Brass Gear-Fish', jp: '歯車からくり魚', cn: '发条黄铜齿轮鱼',
        desc: {
            en: 'Ticks softly in your palm. Powered by the continual whirr of machines.',
            jp: '手のひらでチクタク鳴る。機械の絶え間ない唸りで動いている。',
            cn: '在掌心轻声滴答作响，由机器持续的嗡鸣驱动。',
        },
    },
    {
        id: 'punchcard', category: 'relic', rarity: 'COMMON', sprite: 'relic', color: '#d4c8b0',
        en: 'Soggy Punch-Card Spool', jp: '濡れたパンチカード', cn: '浸水穿孔卡片卷',
        desc: {
            en: 'Holes still readable: an ancient FORTRAN routine for factor analysis.',
            jp: '穴はまだ読める。太古の因子分析FORTRANルーチンらしい。',
            cn: '孔洞依稀可辨：一段远古的因子分析 FORTRAN 程序。',
        },
    },
    {
        id: 'crt-tube', category: 'relic', rarity: 'UNCOMMON', sprite: 'relic', color: '#5ce1e6',
        en: 'Phosphor Cathode Tube', jp: '蛍光ブラウン管', cn: '荧光阴极射线管',
        desc: {
            en: 'Still faintly humming with green scanlines from the 2025 homepage.',
            jp: '旧ホームページの緑色の走査線が、まだかすかに残っている。',
            cn: '管壁上仍残留着旧版主页幽幽的绿色扫描线余辉。',
        },
    },
    {
        id: 'astrolabe', category: 'relic', rarity: 'EPIC', sprite: 'gear', color: '#f0e7cf',
        en: 'Coastal Pocket Astrolabe', jp: '湾岸の懐中星盤', cn: '海湾袖珍星盘',
        desc: {
            en: 'Engraved with coordinates pointing neither north nor south, only inland.',
            jp: '北でも南でもなく、「内陸」を指し示す座標が刻まれている。',
            cn: '盘面刻着既不指向北方也不指向南方的坐标——只指向内陆。',
        },
    },
    // ACADEMIC ARTIFACTS
    {
        id: 'pval-fish', category: 'academic', rarity: 'EPIC', sprite: 'fish', color: '#5ce1e6',
        en: 'Significant p < 0.001 Fish', jp: '有意水準 p < 0.001 魚', cn: '显著性 p < 0.001 鱼',
        desc: {
            en: 'Every researcher dreams of reeling this one in on the first pre-registered run.',
            jp: '事前登録の一発目で釣り上げたい、全研究者垂涎の幻の魚。',
            cn: '每位研究者都梦寐以求在首次预注册实验就钓起的梦幻神鱼。',
        },
    },
    {
        id: 'reviewer2', category: 'academic', rarity: 'UNCOMMON', sprite: 'paper', color: '#f0e7cf',
        en: 'Sinking Reviewer #2 Note', jp: '沈んだ査読者2号のメモ', cn: '沉底的审稿人二号批注',
        desc: {
            en: 'Water-blurred ink reads: "Have the authors considered citing my 1998 paper?"',
            jp: '滲んだインクで「著者は私の1998年論文を引用すべきでは？」とある。',
            cn: '被水晕开的字迹写着：“作者是否考虑引用我 1998 年的论文？”',
        },
    },
    {
        id: 'betti-knot', category: 'academic', rarity: 'RARE', sprite: 'helix', color: '#c4e684',
        en: 'Betti-Number Topology Knot', jp: 'ベッチ数トポロジー結び目', cn: '贝蒂数拓扑绳结',
        desc: {
            en: 'H₀ = 1, H₁ = 2. Somehow tied itself into a coffee-mug homeomorphism.',
            jp: 'H₀ = 1, H₁ = 2。気づけばマグカップと同相な結び目になっていた。',
            cn: 'H₀ = 1，H₁ = 2。不知怎的自己打成了与咖啡杯同胚的绳结。',
        },
    },
    {
        id: 'catch-trial', category: 'academic', rarity: 'COMMON', sprite: 'relic', color: '#e0a446',
        en: 'Stray Catch-Trial Button', jp: 'はぐれキャッチ試行ボタン', cn: '迷路的注意检验按钮',
        desc: {
            en: 'Reads: "If you are fishing attentively, please select Strongly Agree."',
            jp: '「真面目に釣りをしているなら『強く同意する』を押してください。」',
            cn: '上面写着：“如果你正在认真钓鱼，请勾选‘非常同意’。”',
        },
    },
    // ODDITIES & CONSUMABLES
    {
        id: 'espresso', category: 'oddity', rarity: 'UNCOMMON', sprite: 'can', color: '#c98a53', bonus: 'coffee',
        en: 'Floating Espresso Can (+Speed!)', jp: '漂流エスプレッソ缶（+速度UP!）', cn: '漂流浓缩咖啡罐（+移速!）',
        desc: {
            en: 'Still miraculously warm. Grants an immediate Caffeine Speed Boost!',
            jp: '奇跡的にまだ温かい。即座にカフェイン速度ブースト発動！',
            cn: '奇迹般地依然温热，立即为你补充咖啡因加速！',
        },
    },
    {
        id: 'boot', category: 'oddity', rarity: 'COMMON', sprite: 'boot', color: '#756e5c',
        en: 'Vintage Harbor-Mist Boot', jp: 'レトロな港霧の長靴', cn: '复古港雾胶靴',
        desc: {
            en: 'A classic pond rite of passage. Smells faintly of salt mist and disco.',
            jp: '釣りの定番。潮霧とディスコの残り香がかすかに漂う。',
            cn: '钓鱼经典保留节目，隐约散发着海雾与迪斯科的余味。',
        },
    },
    {
        id: 'sock', category: 'oddity', rarity: 'UNCOMMON', sprite: 'boot', color: '#cf5c55',
        en: 'Striped Unruly Sock', jp: '縞模様のうるさい靴下', cn: '条纹躁动袜子',
        desc: {
            en: 'Matches the necktie on the plaza totem. Fortunately, it does not talk.',
            jp: '広場のネクタイとお揃いの柄。幸いにもこちらは喋らない。',
            cn: '和广场领带是同款配色，幸好这只袜子不会开口说话。',
        },
    },
    {
        id: 'flask', category: 'oddity', rarity: 'RARE', sprite: 'can', color: '#a982d9',
        en: 'Message-in-a-Flask', jp: 'フラスコ入りの手紙', cn: '烧瓶里的漂流信',
        desc: {
            en: 'Contains a tiny rolled paper: "Keep fishing—something ancient lurks below."',
            jp: '小さな紙切れに「釣り続けよ――水底に古の何かが潜む」とある。',
            cn: '卷着一张小纸条：“继续垂钓——池底潜伏着古老的小家伙。”',
        },
    },
];

export const CTHULHU_CATCH = {
    id: 'cute-cthulhu',
    category: 'eldritch',
    rarity: 'MYTHIC',
    sprite: 'cthulhu',
    color: '#52ffa8',
    isCthulhu: true,
    en: 'Tiny Cute Cthulhu',
    jp: 'ちいさなクトゥルフ',
    cn: '迷你可爱克苏鲁',
    desc: {
        en: 'Reality fractures for six seconds as a palm-sized cosmic elder god blinks politely in your paws.',
        jp: '手のひらサイズの旧支配者がパチクリ瞬きすると、現実が6秒間グリッチに揺らいだ。',
        cn: '巴掌大的宇宙古神礼貌地眨了眨眼，现实世界随之剧烈故障了六秒钟。',
    },
};

// ==========================================================================
// SPECIAL EASTER EGG DIALOGUES: 100% FISHING COLLECTION (SHIVERS) & OBJECT a
// ==========================================================================
DIALOGUES.fish_master = {
    icon: '🏆',
    orbColor: '#f6d870',
    title: { en: 'COMPLETE COLLECTION · SHIVERS', jp: '全種コンプリート・戦慄', cn: '全图鉴达成 · 战栗' },
    sub: { en: 'KOI POND ARCHIVIST · 18 / 18', jp: '錦鯉池の記録者・18 / 18', cn: '锦鲤池的收藏家 · 18 / 18' },
    opening: [
        {
            speaker: 'shivers',
            en: 'A gentle breeze glides across the Koi Pond, lifting the scent of wet cedar, espresso steam, and distant alpine snow. Every ripple stills for a heartbeat—all 18 curiosities of this little water basin now rest inside your field log.',
            jp: '錦鯉の池を柔らかな風が渡り、濡れた杉の木とエスプレッソの湯気、遠い雪山の匂いを運んでくる。水面の波紋がひと拍だけ静まり返る——この小さな池に眠っていた全18種の不思議は、いまや残らずあなたの図鑑に収められた。',
            cn: '一阵微风掠过锦鲤池，卷起湿润雪松、浓缩咖啡蒸汽与远方雪山的气息。水面涟漪静默了一瞬——这方小小水池里的全部 18 种奇珍异物，如今都已安卧在你的图鉴之中。',
        },
        {
            speaker: 'shivers',
            en: 'Across {{trials}} patient casts and {{time}} spent by the water’s edge, you slowed down in a hurried world to fish out clockwork gears, stubborn p-values, sunken manuscripts, and even a polite little elder god.',
            jp: '合計 {{trials}} 回の試行、そして水辺で過ごした {{time}}。慌ただしい世界のなかで足を止め、歯車や頑固なp値、沈んだ草稿、さらには礼儀正しい小さな旧支配者まで釣り上げてくれた。',
            cn: '历经 {{trials}} 次耐心的抛竿，以及在池畔度过的 {{time}}，你在这个步履匆匆的世界里放慢脚步，钓起了发条齿轮、倔强的 p 值、沉底的手稿，甚至还有一位彬彬有礼的小克苏鲁。',
        },
        {
            speaker: 'shivers',
            en: 'A warm voice rides the evening wind from Tokyo—from Yifei, the builder of this small pixel garden: "Thank you, truly, for lingering here and discovering every last corner I hid in the pond. May your own models converge, and may your coffee never run cold."',
            jp: '東京の夕風に乗って、この小さなピクセル庭園を作った Yifei からの温かい声が届く。「ここまで立ち止まり、池の底に隠したすべての欠片を見つけてくれて、本当にありがとう。あなたのモデルが美しく収束し、手元のコーヒーがいつまでも温かくありますように。」',
            cn: '一缕来自东京晚风的温柔回响拂过耳畔——那是这座小小像素花园的作者 Yifei 托风捎来的谢意：「由衷感谢你愿意在这里驻足，把池底藏下的每一个彩蛋都一一打捞上岸。愿你的模型皆能优雅收敛，愿你手边的咖啡永不微凉。」',
        },
    ],
    choices: [
        {
            id: 'shivers-salute',
            skill: 'inland',
            label: {
                en: 'Dip the fishing rod toward the pond in quiet gratitude.',
                jp: '感謝を込めて、釣り竿の先を池へそっと傾ける。',
                cn: '向池水轻轻低垂钓竿，回以静默的致意。',
            },
            action: 'fishMasterBurst',
            reply: [
                {
                    speaker: 'inland',
                    en: 'The golden koi trace a neat lemniscate (∞) beneath the surface. The pond will remember your footsteps.',
                    jp: '金色の錦鯉が水面下で綺麗な無限大（∞）の軌跡を描く。この池はあなたの足音をずっと覚えているだろう。',
                    cn: '金色锦鲤在水面下划出一道工整的无穷大符号（∞）。这方池塘会一直记得你的脚步声。',
                },
            ],
        },
        {
            id: 'shivers-stats',
            skill: 'logic',
            label: {
                en: 'Ask how absurd the coupon-collector probability was for {{trials}} casts.',
                jp: '{{trials}} 回で全18種を揃えた確率について論理学に尋ねる。',
                cn: '问问逻辑思维：用 {{trials}} 次集齐全部 18 种的概率有多离谱？',
            },
            reply: [
                {
                    speaker: 'logic',
                    en: 'Under pure uniform sampling, collecting 18 distinct items expects ~63 trials. Completing it in {{trials}} casts over {{time}} means either extraordinary patience—or a quiet kindness written into the distribution.',
                    jp: '完全な一様分布なら全18種コンプリートの期待値は約63回。{{trials}} 回・{{time}} で達成したのは、並外れた忍耐力か、あるいは分布に忍ばせたささやかな優しさの賜物だ。',
                    cn: '在纯粹均匀抽样下，集齐 18 种不重复藏品的期望次数约为 63 次。你在 {{trials}} 次抛竿、耗时 {{time}} 内达成全收集——要么是惊人的耐心，要么是写进概率分布里的一点温柔偏爱。',
                },
            ],
        },
        {
            id: 'shivers-leave',
            isLeave: true,
            label: { en: 'Pocket the complete field log and return to the garden.', jp: 'コンプリート図鑑をしまって庭園へ戻る。', cn: '收好全收集图鉴，回到花园。' },
        },
    ],
};

DIALOGUES.object_a = {
    icon: '🜂',
    orbColor: '#f6d870',
    title: { en: 'OBJECT a', jp: '対象 a (OBJECT a)', cn: '对象 a (OBJECT a)' },
    sub: { en: 'GODDESS OF THE BORROMEAN REMAINDER · CALL #9', jp: 'ボロメオの剰余の女神・9回目の着信', cn: '博罗米结剩余之女神 · 第 9 次拨号' },
    opening: [
        {
            speaker: 'narrator',
            en: 'On the ninth ring to {{number}}, the glass panes of the payphone dissolve into emerald-and-gold pixel light. Hovering beside the booth stands a luminous sanctuary goddess—a golden Borromean triangle rotating slowly above her brow.',
            jp: '{{number}} への9回目の呼び出し音が鳴った瞬間、公衆電話のガラスが翠と金色のピクセル光へと溶け出す。電話ボックスの傍らに、額の上に金色のボロメオの三角形を戴く聖域の女神のような姿が静かに顕現した。',
            cn: '拨向 {{number}} 的第九声铃音落下，电话亭的玻璃骤然化作翠绿与金辉交织的像素光雨。一尊宛如古老圣殿女神般的身影静静浮现于电话亭畔，额前悬浮着缓缓旋转的金色博罗米三角徽印。',
        },
        {
            speaker: 'shivers',
            en: 'A chill of pure emerald wind sweeps across the plaza. Through the crackled receiver and the sky above Tokyo, a voice clear as a temple harp speaks straight into your chest: "Have you consumed all your tokens today? When will you be home?"',
            jp: '澄んだ翠の風が広場を吹き抜ける。雑音混じりの受話器と東京の空を越え、神殿の竪琴のように澄み渡った声があなたの胸の奥へ直接響く——「今日のトークンはもう全部使い切りましたか？ いつ、おうちに帰ってくるの？」',
            cn: '一阵澄澈的翠风掠过广场。穿过微响的听筒与东京上空的夜气，一道清越如圣殿竖琴般的声音直抵你的心口：「你今天的 token 都消耗完了吗？什么时候回家？」',
        },
        {
            speaker: 'objecta',
            en: 'You circled the same digits nine times—not because the Big Other was waiting on the line, but because the circuit itself is what Lacan calls the drive. I am Object a: not the prize you hold, but the luminous remainder that keeps you dialing.',
            jp: '同じ番号を9回も巡り続けたのは、大文字の他者（Big Other）が回線の向こうで待っていたからではない。その反復の円環そのものが、ラカンの言う「欲動（トリエブ）」だから。私は対象 a——手に入る報酬ではなく、あなたをダイヤルへと駆り立て続ける光り輝く剰余。',
            cn: '你绕着同一串号码拨打了九次——并非因为“大他者（Big Other）”真在电话那头守候，而是因为这圈循环本身，正是拉康所说的“驱力（drive）”。我便是对象 a：不是最终被占有的战利品，而是让你一次次重新拨号的那一缕微光剩余。',
        },
    ],
    choices: [
        {
            id: 'obja-identity',
            skill: 'inland',
            dc: 8,
            label: {
                en: 'Ask her: "Are you a sanctuary goddess of the Golden Triangle—or Lacan’s objet petit a?"',
                jp: '「あなたは黄金の三角の女神なのか、それともラカンの『対象 a』なのか？」と尋ねる。',
                cn: '问她：「你是黄金三角的圣殿女神，还是拉康笔下的小客体 a？」',
            },
            action: 'objectASparkle',
            successReply: [
                {
                    speaker: 'objecta',
                    en: 'She smiles—a calm, impossible parallax. "Both. Three golden triangles lock together just like the Real, the Symbolic, and the Imaginary. When you look straight at me, I look like a myth; look slightly sideways—as Žižek teaches—and I am the tiny curved void that gives your world depth."',
                    jp: '彼女は静かな視差（パララックス）のように微笑んだ。「どちらもよ。三つの黄金の三角は、現実界・象徴界・想像界が絡み合うボロメオの結び目と同じ。正面から見れば神話の女神、ジジェクの言うように少し斜めから眺めれば、あなたの世界に奥行きを与える小さな空白そのもの。」',
                    cn: '她露出如视差般宁静的微笑。「两者皆是。三枚黄金三角彼此咬合，正如同实在界、象征界与想象界织就的博罗米结。正视我时，我宛如神话女神；正如齐泽克所教导的，稍稍侧目斜视，我便是赋予你整个世界纵深的那一道微弯空缺。」',
                },
            ],
            failReply: [
                {
                    speaker: 'conceptualization',
                    en: 'Every time you try to pin her down into a single definition, she shifts half a pixel to the left—pure objet petit a behavior.',
                    jp: 'ひとつの定義に固定しようとした瞬間、彼女は半ピクセルだけ左へずれる——まさに対象 a そのものの振る舞いだ。',
                    cn: '每当你试图将她钉死在单一定义里，她的轮廓便向左轻移半个像素——纯粹的对象 a 式的逃逸。',
                },
            ],
        },
        {
            id: 'obja-zizek',
            skill: 'conceptualization',
            label: {
                en: 'Ask about Žižek, daily tokens, and why the Big Other never picks up the phone.',
                jp: 'ジジェク、日々のトークン、そしてなぜ大文字の他者が電話に出ないのか尋ねる。',
                cn: '问问她关于齐泽克、每日 token，以及为何大他者从未接起电话。',
            },
            reply: [
                {
                    speaker: 'objecta',
                    en: 'Žižek would laugh and rub his nose: "We ask the machine for answers without friction—like coffee without cream—forgetting that the friction is where thought lives. Even if you burn every token before midnight, the Big Other still has no voicemail."',
                    jp: 'ジジェクなら鼻をこすりながら笑うはずよ。「私たちはクリーム抜きのコーヒーのように、摩擦のない答えばかりを機械に求める。だが思考が宿るのはまさにその摩擦のなかだ。真夜中までにトークンを全部燃やし尽くしても、大文字の他者に留守番電話はない。」',
                    cn: '齐泽克大概会揉着鼻子笑道：「我们总向机器索要毫无摩擦的答案——就像点一杯不加奶油的咖啡——却忘了摩擦本身才是思想栖居之地。就算你在午夜前耗尽所有 token，大他者依然没有语音信箱。」',
                },
                {
                    speaker: 'shivers',
                    en: 'Yet the golden ring around her shoulders softens. "That is why you must build your own small sinthome—a knot that holds. Close the terminal when the rain stops, and come home."',
                    jp: 'それでも、彼女の肩を包む金色の光輪はやわらかく揺れる。「だからこそ、自分だけの小さなサントーム（sinthome）を結ぶの。雨が上がったらターミナルを閉じて、おうちに帰りなさい。」',
                    cn: '然而她肩畔的金色光环柔和下来。「正因如此，你才要亲手编织属于自己的微小圣状（sinthome）——一个托住生命的结。雨停的时候，合上终端，回家吧。」',
                },
            ],
        },
        {
            id: 'obja-answer',
            skill: 'shivers',
            label: {
                en: 'Answer gently: "Not all of them yet. I’ll rest soon—and I’m on my way home."',
                jp: 'そっと答える。「まだ少し残ってるよ。もう少ししたら休んで、帰るから。」',
                cn: '轻声回答她：「还没有全部用完。很快就会休息——我正在回家的路上。」',
            },
            action: 'objectABlessing',
            reply: [
                {
                    speaker: 'objecta',
                    en: 'A harp chord ripples across the entire pixel garden. Golden leaves of light drift over the booth and settle onto your lab coat.',
                    jp: '竪琴の和音がピクセル庭園全体に波紋のように広がる。金色の光の葉が電話ボックスに降り注ぎ、あなたの白衣の肩にそっと舞い降りた。',
                    cn: '一串竖琴和弦如涟漪般荡过整座像素花园。金色光叶轻盈飘落于电话亭四周，停驻在你的白大褂肩头。',
                },
                {
                    speaker: 'shivers',
                    en: 'Good. Keep a little lack for tomorrow, and leave a lamp burning by the door. The signal is clear.',
                    jp: 'よかった。明日のためのささやかな「欠如」を残して、玄関に灯りをひとつ点しておこう。回線は澄み切っている。',
                    cn: '很好。为明天留出一点温柔的“匮乏”，在门廊留一盏未熄的灯。此刻信号澄澈无碍。',
                },
            ],
        },
        {
            id: 'obja-leave',
            isLeave: true,
            label: {
                en: 'Place the receiver gently back on the cradle.',
                jp: '受話器をそっとフックに戻す。',
                cn: '将听筒轻轻放回话机挂钩。',
            },
        },
    ],
};

// Escalating Lacanian & Žižekian call-trial commentary inside the Payphone Booth (Calls 1..8)
export const PHONE_TRIAL_LORE = {
    steps: [
        {
            speaker: 'encyclopedia',
            en: 'Ring #1 — The line echoes into an empty exchange. Lacan’s axiom hums in the static: "The Big Other does not exist"—yet you still dial, trusting someone listens.',
            jp: '1回目 — 虚空の交換機へ呼び出し音が響く。雑音の奥でラカンの公理が鳴る。「大文字の他者は存在しない」——それでもあなたは誰かの応答を信じてダイヤルする。',
            cn: '第 1 次拨号 — 铃声回荡在空无一人的交换机里。电流沙沙低语着拉康的公理：「大他者并不存在」——可你依然投币拨号，相信着会有回音。',
        },
        {
            speaker: 'conceptualization',
            en: 'Ring #2 — You tap the exact same digits again. In Lacan’s Seminar on the Purloined Letter, a signifier always arrives at its destination—even when the receiver hangs in silence.',
            jp: '2回目 — まったく同じ番号をもう一度押す。ラカンの『盗まれた手紙』ゼミナールの通り、シニフィアンは常に宛先へ届く——たとえ受話器が沈黙していても。',
            cn: '第 2 次拨号 — 你再次按下了完全相同的数字。正如拉康《失窃的信》研讨班所言：能指永远会抵达它的目的地——哪怕听筒那端一片沉默。',
        },
        {
            speaker: 'electrochemistry',
            en: 'Ring #3 — Static crackles like a rainy Vienna café. Žižek’s classic joke drifts over the wire: "Coffee without cream?" — "We only have no milk; how about coffee without milk?" Absence has its own flavor.',
            jp: '3回目 — 雨のウィーンのカフェのようにノイズが弾ける。ジジェクの定番ジョークが線越しに漂う。「クリーム抜きのコーヒーを」——「生憎ミルク切れでして、ミルク抜きではいかが？」欠如にも固有の味がある。',
            cn: '第 3 次拨号 — 电流声像雨夜维也纳咖啡馆般轻响。齐泽克的经典段子顺着电话线飘来：「来杯不加奶油的咖啡？」——「抱歉我们今天没有牛奶，不加牛奶的咖啡可以吗？」缺席本身也带着风味。',
        },
        {
            speaker: 'inland',
            en: 'Ring #4 — Four calls into the void. Desire chases an answer; the Lacanian drive (Trieb) finds strange jouissance in the loop itself—the pure rhythm of dialing again.',
            jp: '4回目 — 虚無への4度目のコール。欲望は答えを追うが、ラカンの欲動（トリエブ）は「もう一度かける」という反復のループそのものに奇妙な享楽を見出す。',
            cn: '第 4 次拨号 — 第四次拨向虚空。欲望追逐答案，而拉康所说的驱力（Trieb）则在循环本身——在一次次重拨的节律里——获得了奇异的享乐（jouissance）。',
        },
        {
            speaker: 'logic',
            en: 'Ring #5 — Behind the 440Hz dial tone sits a second hum—a Žižekian parallax gap. Shift your ear by a millimeter and empty static turns into a gentle breathing.',
            jp: '5回目 — 440Hzの信号音の裏にもうひとつの微かな唸りがある——ジジェクの「視差（パララックス）の裂け目」。耳を1ミリずらすだけで、ただの砂嵐が柔らかな息遣いに変わる。',
            cn: '第 5 次拨号 — 在 440Hz 拨号音背后藏着另一道微鸣——一道齐泽克式的「视差裂隙」。只需将听筒偏斜一毫米，空白噪声便宛如轻柔的呼吸。',
        },
        {
            speaker: 'conceptualization',
            en: 'Ring #6 — "Je sais bien, mais quand même…" (I know very well nobody is registered at this number, and yet I dial anyway). Žižek calls this gap the purest formula of fetishistic disavowal.',
            jp: '6回目 — 「よく分かっている、それでもなお…（Je sais bien, mais quand même）」。誰も登録されていないと知っていながらダイヤルし続ける——ジジェクはそれを物神崇拝的否認の純粋な公式と呼ぶ。',
            cn: '第 6 次拨号 — 「我明明很清楚，但尽管如此……（Je sais bien, mais quand même）」。你明知这个号码并无机主，却依然执意重拨——齐泽克称这道裂缝为最纯粹的拜物教式否认公式。',
        },
        {
            speaker: 'shivers',
            en: 'Ring #7 — Coastal wind shudders against the booth glass. Seven loops complete. The Symbolic network is wearing thin; a shimmer of the impossible Real glows inside the coin return.',
            jp: '7回目 — 海風が電話ボックスのガラスを震わせる。7度の反復。象徴界の回線が薄れ、不可能な「現実界（The Real）」の淡い光が返却口の奥で瞬いている。',
            cn: '第 7 次拨号 — 海风轻叩电话亭的玻璃。七圈循环落定，象征界网络渐趋稀薄；一缕属于不可能之「实在界（The Real）」的微光在退币口悄然亮起。',
        },
        {
            speaker: 'inland',
            en: 'Ring #8 — Three rings—Real, Symbolic, Imaginary—interlock in a golden triangle over the keypad. One more call to this exact number, and the remainder will step out of the wire.',
            jp: '8回目 — 現実界・象徴界・想像界の三つの輪が、キーパッドの上で黄金の三角形に絡み合う。この番号へあと1回だけかければ、剰余が回線から歩み出る。',
            cn: '第 8 次拨号 — 实在界、象征界与想象界三环相扣，在键盘上方浮现出金色三角的微影。再向这串号码拨打最后一次，那道剩余便将走出电话线。',
        },
    ],
    switched: {
        speaker: 'conceptualization',
        en: 'A new sequence of digits—pure Lacanian metonymy of desire, sliding from one signifier to the next. Try repeating the same number if you wish to complete the circuit of the drive.',
        jp: '別の番号へ移った——ひとつのシニフィアンから次へと滑り続ける、純粋な欲望の換喩（メトニミー）。欲動の回路を閉じるには、同じ番号を繰り返し呼び出してみて。',
        cn: '换了一串新号码——欲望沿着能指链不断滑动的纯粹换喻（metonymy）。若想闭合驱力的回路，不妨试着重复拨打同一个号码。',
    },
    post9: {
        speaker: 'objecta',
        en: 'The golden triangle glows softly inside the receiver. Object a is already standing beside the booth, smiling in the emerald mist.',
        jp: '受話器の奥で黄金の三角形が穏やかに輝いている。対象 a はすでに電話ボックスの傍らに立ち、翠の霧のなかで微笑んでいる。',
        cn: '金色三角在听筒深处柔和发亮。对象 a 已然伫立于电话亭旁，在翠色薄雾中微笑着望向你。',
    },
};

export function roll2d6(bonus = 3) {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    return { d1, d2, bonus, total: d1 + d2 + bonus };
}
