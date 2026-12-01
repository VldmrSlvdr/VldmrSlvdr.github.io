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

export function roll2d6(bonus = 3) {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    return { d1, d2, bonus, total: d1 + d2 + bonus };
}
