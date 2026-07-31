import type { Quote } from "../types";

export const quotes: Quote[] = [
  // 二宮尊徳
  {
    id: "q001",
    text: "道徳なき経済は犯罪であり、経済なき道徳は寝言である。",
    authorId: "ninomiya-sontoku",
    category: "business",
    tags: ["経済", "道徳", "商い"],
    worryTags: ["confidence"],
    modernTranslation:
      "倫理を欠いた金儲けは犯罪に等しく、逆に経済的な裏付けのない理想論はただの寝言にすぎない。",
    background:
      "藩の財政再建に奔走した尊徳が、利益追求と道徳心は対立するものではなく、両輪であるべきだと説いた言葉。当時は商業を卑しむ風潮が根強かったが、尊徳は実利と道義の両立こそが持続可能な繁栄を生むと考えた。",
    modernApplication:
      "企業のCSRやサステナビリティ経営の考え方に通じる。利益だけを追う経営も、理想だけを語る経営も長続きしない。数字と倫理、両方に目を配ることが今のビジネスにも求められている。",
    todayAction: "今日の仕事の判断を一つ、「利益」と「誠実さ」の両方の物差しで見直してみる。",
    popularity: 98,
    isNew: false,
  },
  {
    id: "q002",
    text: "小を積んで大と為す。",
    authorId: "ninomiya-sontoku",
    category: "learning",
    tags: ["努力", "継続", "積小為大"],
    worryTags: ["persistence"],
    modernTranslation: "小さな努力の積み重ねが、やがて大きな成果を生む。",
    background:
      "「積小為大（せきしょういだい）」は尊徳の報徳思想の核心を表す言葉。荒れた農地の再建も、一鍬一鍬の地道な作業の積み重ねからしか始まらないという実体験に基づく教え。",
    modernApplication:
      "資格取得やダイエット、貯蓄など、大きな目標ほど日々の小さな行動に分解することが達成の近道になる。デスクの整理を5分行う、資料作成の最初の1行を書く、といった小さな一歩が積み重なって成果になる。",
    todayAction: "今日はデスクの整理を5分間だけ行う。",
    popularity: 95,
    isNew: true,
  },
  {
    id: "q003",
    text: "至誠と勤労、分度と推譲、これ報徳の四大綱領なり。",
    authorId: "ninomiya-sontoku",
    category: "life",
    tags: ["誠実", "勤労", "節度"],
    worryTags: ["busy_days"],
    modernTranslation:
      "誠を尽くして働くこと、自分の身の丈をわきまえること、余った分を他者に譲ること。この四つが人としての生き方の基本である。",
    background:
      "尊徳が農村復興の実践の中で体系化した「報徳思想」の四本柱。単なる精神論ではなく、家計や藩財政の再建計画にも組み込まれた実践的な行動指針だった。",
    modernApplication:
      "収入や時間の「分度（範囲）」を決めてから使う家計管理や、余力をチームや地域に還元する働き方は、現代のワークライフバランスや社会貢献の考え方に重なる。",
    todayAction: "今日使う時間やお金について、自分なりの「ここまで」という分度を一つ決めてみる。",
    popularity: 72,
  },
  {
    id: "q004",
    text: "誠の道は、他を愛し、他を利し、他を生かすにあり。",
    authorId: "ninomiya-sontoku",
    category: "relationships",
    tags: ["利他", "誠実"],
    worryTags: ["work_relationships"],
    modernTranslation: "誠実に生きる道とは、他人を愛し、他人の利益を考え、他人を活かすことにある。",
    background:
      "尊徳は農村復興にあたり、自分だけが得をする改革は長続きしないと繰り返し説いた。関わる人すべてが利益を得られる仕組みづくりを重視した思想がにじむ言葉。",
    modernApplication:
      "職場でのWin-Winの関係づくりや、後輩の成長を助けることが巡り巡って自分の評価にもつながるという考え方に通じる。",
    todayAction: "今日、一人の同僚や家族のために、見返りを求めない小さな手助けをしてみる。",
    popularity: 60,
  },

  // 石田梅岩
  {
    id: "q005",
    text: "実の商人は、先も立ち、我も立つことを思うなり。",
    authorId: "ishida-baigan",
    category: "business",
    tags: ["商い", "信頼"],
    worryTags: ["work_relationships"],
    modernTranslation: "本物の商人とは、相手にも利益があり、自分にも利益があるように考えるものだ。",
    background:
      "商業が卑しいものとされがちだった時代に、梅岩は正直な商いによる利益は正当なものであると説いた。買い手と売り手の双方が満足する取引こそ、商いの本質であるとした「先も立ち、我も立つ」は石門心学を象徴する言葉。",
    modernApplication:
      "現代のマーケティングにおける「顧客価値」の考え方そのもの。自社の利益だけを優先した取引は信頼を失い、長期的な関係を築けない。",
    todayAction: "今日の商談やお願いごとを一つ、相手のメリットの言葉に言い換えてみる。",
    popularity: 88,
  },
  {
    id: "q006",
    text: "商人の道も学問なり。",
    authorId: "ishida-baigan",
    category: "learning",
    tags: ["学問", "商い"],
    worryTags: ["confidence"],
    modernTranslation: "商売の道を極めることもまた、立派な学問の一つである。",
    background:
      "武士の学問こそが本物の学問とされた時代に、梅岩は商人としての実践知もまた学問に値すると主張した。町人が学ぶための私塾「心学講舎」を開き、身分によらず誰もが学べる場を提供した。",
    modernApplication:
      "どんな仕事にも専門性と探究の価値があるという考え方。専門職か否かに関わらず、日々の仕事の中に学びを見出す姿勢が成長につながる。",
    todayAction: "今日の自分の仕事の中から、一つ「学び」だと思えることを見つけてメモする。",
    popularity: 55,
  },
  {
    id: "q007",
    text: "倹約は美徳なり、吝嗇にはあらず。",
    authorId: "ishida-baigan",
    category: "life",
    tags: ["倹約", "節度"],
    worryTags: ["busy_days"],
    modernTranslation: "無駄を省く倹約は美徳であり、ただ出し惜しむ「けち」とは違うものだ。",
    background:
      "梅岩は倹約を単なる節約ではなく、物や人の力を無駄にせず最大限に活かす態度として捉えた。ため込むための「吝嗇」とは明確に区別している。",
    modernApplication:
      "ミニマリズムやサステナブル消費の考え方に近い。「使わないものを持たない」ではなく「持っているものを活かしきる」という視点が現代にも通じる。",
    todayAction: "今日、使っていないものを一つ、活用するか手放すか決める。",
    popularity: 48,
  },
  {
    id: "q008",
    text: "心を知るは学問の始めなり。",
    authorId: "ishida-baigan",
    category: "life",
    tags: ["内省", "学問"],
    worryTags: ["confidence"],
    modernTranslation: "自分自身の心を知ることこそが、あらゆる学びの出発点である。",
    background:
      "石門心学は「性を知り心を知る」ことを重視した実践哲学。梅岩は知識の量よりも、まず自分自身と向き合うことの大切さを繰り返し説いた。",
    modernApplication:
      "自己理解を出発点とするキャリア開発やコーチングの考え方に近い。振り返りの習慣が成長の土台になる。",
    todayAction: "今日一日を振り返り、心が動いた瞬間を一つ書き出してみる。",
    popularity: 51,
  },

  // 中江藤樹
  {
    id: "q009",
    text: "知は行の始、行は知の成なり。",
    authorId: "nakae-toju",
    category: "learning",
    tags: ["知行合一", "実践"],
    worryTags: ["persistence"],
    modernTranslation: "知ることは行動の出発点であり、行動することによって初めて知は完成する。",
    background:
      "陽明学の核心思想「知行合一」を表す言葉。藤樹は知識だけを積み上げて実践を伴わないことを厳しく戒め、学びは行動によって初めて意味を持つと説いた。",
    modernApplication:
      "「勉強したつもり」「わかったつもり」で終わらせず、実際に手を動かして初めてスキルになるという学習観。インプットとアウトプットを一体で捉える姿勢。",
    todayAction: "今日学んだことを一つ、実際に試すか誰かに話すかしてアウトプットする。",
    popularity: 70,
  },
  {
    id: "q010",
    text: "孝は百行の本なり。",
    authorId: "nakae-toju",
    category: "relationships",
    tags: ["孝行", "家族"],
    worryTags: ["work_relationships"],
    modernTranslation: "親を敬い大切にする心こそが、あらゆる正しい行いの根本にある。",
    background:
      "藤樹は身近な家族を大切にすることが、社会全体を思いやる心につながると考えた。彼自身、老母を案じて武士の職を辞し郷里に帰ったという逸話が残る。",
    modernApplication:
      "身近な人間関係を大切にできない人は、より広い人間関係も築きにくいという考え方。まず家族や身近な同僚との関係を見直すことが、対人スキル向上の第一歩になる。",
    todayAction: "今日、家族か身近な人に感謝の言葉を一つ伝えてみる。",
    popularity: 44,
  },
  {
    id: "q011",
    text: "人の心は、初め皆善なり。",
    authorId: "nakae-toju",
    category: "life",
    tags: ["性善説", "内省"],
    worryTags: ["confidence"],
    modernTranslation: "人の心は生まれつき、みな善いものとして備わっている。",
    background:
      "陽明学の性善説に基づく考え方。藤樹は、人が悪事をなすのは本来の善性が曇らされているだけであり、学びと修養によって本来の善さを取り戻せると説いた。",
    modernApplication:
      "自己肯定感が下がったときに、失敗した自分を全否定せず「本来の自分」を思い出す視点を与えてくれる考え方。",
    todayAction: "今日の自分の行動の中から、良かったところを一つだけ認めてあげる。",
    popularity: 39,
  },

  // 吉田松陰
  {
    id: "q012",
    text: "至誠にして動かざる者は、未だこれあらざるなり。",
    authorId: "yoshida-shoin",
    category: "life",
    tags: ["至誠", "情熱"],
    worryTags: ["courage"],
    modernTranslation: "この上ない誠実さをもって事に当たれば、相手や物事を動かせないことなどありはしない。",
    background:
      "松下村塾で多くの志士を育てた松陰の信条。孟子の言葉を引きながら、小手先の策略よりも、まっすぐな誠実さこそが人と社会を動かす最大の力だと説いた。",
    modernApplication:
      "交渉や説得の場面で、テクニックよりもまず本気度・誠実さが相手の心を動かすという考え方。信頼関係の土台になる。",
    todayAction: "今日一つ、遠慮していた本音を、誠実な言葉で相手に伝えてみる。",
    popularity: 80,
  },
  {
    id: "q013",
    text: "志を立てて、以て万事の源となす。",
    authorId: "yoshida-shoin",
    category: "life",
    tags: ["志", "目標"],
    worryTags: ["courage"],
    modernTranslation: "まず志を立てることが、すべての行動の源泉となる。",
    background:
      "松陰は弟子たちに、具体的な方法論よりもまず「何のために生きるか」という志を定めることの重要性を説いた。志があれば困難の中でも進む方向を見失わない。",
    modernApplication:
      "目標設定において、Howの前にWhyを明確にすることの重要性。キャリアの軸を定めることが、日々の意思決定をぶれさせない。",
    todayAction: "今日、自分が本当に大事にしたいことを一文で書き出してみる。",
    popularity: 76,
  },
  {
    id: "q014",
    text: "自ら反みて縮くんば、千万人と雖も吾往かん。",
    authorId: "yoshida-shoin",
    category: "life",
    tags: ["勇気", "信念"],
    worryTags: ["courage"],
    modernTranslation: "自分の胸に問うて正しいと確信できるなら、たとえ相手が千万人であろうとひるまず進む。",
    background:
      "孟子由来のこの言葉を座右の銘とした松陰は、幕府の政策を批判し投獄されながらも、自らの信念を曲げなかった。多勢に無勢でも、正しいと信じる道を進む覚悟を示す。",
    modernApplication:
      "周囲の反対や同調圧力に流されず、自分の信念に基づいて意思決定する場面での支えになる言葉。新規事業の提案や異議申し立てなど、少数派の立場での挑戦に勇気を与える。",
    todayAction: "今日、周りに流されず自分の意見だと思うことを一つ、はっきり口にしてみる。",
    popularity: 66,
  },
  {
    id: "q015",
    text: "夢なき者は理想なし、理想なき者は信念なし。",
    authorId: "yoshida-shoin",
    category: "learning",
    tags: ["夢", "理想"],
    worryTags: ["courage"],
    modernTranslation: "夢を持たない者に理想は生まれず、理想を持たない者には確固たる信念も生まれない。",
    background:
      "後世に松陰の教えとして広く語り継がれてきた言葉。夢・理想・信念・計画・実行・成功が一本の線でつながっているという教育観を表すとされる。",
    modernApplication:
      "目標を持たずに日々を過ごすと、判断基準やモチベーションの軸を失いやすい。まず「こうありたい」という夢を描くことがすべての出発点になる。",
    todayAction: "今日、5年後にどうなっていたいか、一つだけ夢を紙に書いてみる。",
    popularity: 58,
  },

  // 大原幽学
  {
    id: "q016",
    text: "先も立ち、我も立つ、これ交わりの道なり。",
    authorId: "ohara-yugaku",
    category: "relationships",
    tags: ["共助", "地域"],
    worryTags: ["work_relationships"],
    modernTranslation: "相手も自分も、共に成り立つようにすることが人づきあいの基本である。",
    background:
      "幽学は「先祖株組合」という共同出資の仕組みを作り、村人同士が助け合いながら経済的にも自立できる仕組みを作り上げた。個人の利益と共同体の利益を両立させる発想が根底にある。",
    modernApplication:
      "職場やコミュニティにおける協働の考え方。自分だけ得をする交渉ではなく、関わる全員が利益を得られる仕組みを設計する姿勢。",
    todayAction: "今日のチームでの相談事を一つ、みんなが得する形に調整してみる。",
    popularity: 33,
  },
  {
    id: "q017",
    text: "身を修め、家を斉えて後に、事を成すべし。",
    authorId: "ohara-yugaku",
    category: "life",
    tags: ["自己管理", "基礎"],
    worryTags: ["busy_days"],
    modernTranslation: "まず自分の心身を整え、身近な生活を整えてから、大きな物事に取り組むべきである。",
    background:
      "幽学は農村再建にあたり、まず一人ひとりの生活習慣や家計を立て直すことから着手した。基礎の乱れたまま大きな改革をしても長続きしないという実践から得た教え。",
    modernApplication:
      "大きな目標に取り組む前に、まず生活リズムや基本的な体調管理を整えることの重要性。土台のない上に成果は積み上がらない。",
    todayAction: "今日は普段より15分早く休み、生活リズムを一つ整えてみる。",
    popularity: 29,
  },

  // 鈴木正三
  {
    id: "q018",
    text: "一切の職業は皆仏行なり。",
    authorId: "suzuki-shosan",
    category: "business",
    tags: ["仕事観", "職業"],
    worryTags: ["confidence"],
    modernTranslation: "どんな仕事であっても、それに打ち込むことは仏道の修行と変わらない尊い行いである。",
    background:
      "禅僧でありながら武士出身の正三は、農業・商業・職人仕事などあらゆる職業に貴賎はなく、目の前の仕事に一心に打ち込むこと自体が悟りへの道であると説いた「職業即仏行」の思想。",
    modernApplication:
      "「どんな仕事にも意味がある」という職業観。単純に見える作業でも、真摯に向き合うことで自己成長や充実感につながるという考え方は、現代のジョブ・クラフティングにも通じる。",
    todayAction: "今日のルーティン業務を一つ、いつもより丁寧に仕上げてみる。",
    popularity: 41,
  },
  {
    id: "q019",
    text: "農業則ち仏行なり。",
    authorId: "suzuki-shosan",
    category: "life",
    tags: ["労働", "修行"],
    worryTags: ["busy_days"],
    modernTranslation: "田畑を耕す労働そのものが、仏の道を歩む修行にほかならない。",
    background:
      "正三は農民たちに向けた仮名草子『万民徳用』の中で、日々の労働こそが最も身近な修行の場であると説いた。特別な修行の場に行かずとも、日常の仕事の中に悟りの道はあるとした。",
    modernApplication:
      "「特別な自己啓発の場」を探すのではなく、日々の仕事そのものを成長の機会として捉え直す視点。マインドフルワークの発想に近い。",
    todayAction: "今日の作業を一つ、雑念を払って目の前のことだけに集中してやってみる。",
    popularity: 27,
  },

  // 貝原益軒
  {
    id: "q020",
    text: "養生の術は、まず心気を養うにあり。",
    authorId: "kaibara-ekken",
    category: "life",
    tags: ["健康", "養生"],
    worryTags: ["busy_days"],
    modernTranslation: "健康を保つための第一の心得は、まず心の状態を穏やかに保つことである。",
    background:
      "『養生訓』は日本最古の健康指南書の一つとされ、益軒は食事や運動に先立って、まず心の平静を保つことが健康の基本だと説いた。当時としては先進的な心身一体の健康観。",
    modernApplication:
      "睡眠や食事の前に、まずストレスマネジメントやメンタルケアを重視する現代の健康観に通じる。忙しい時こそ、心を落ち着ける時間を意識的に作ることが大切。",
    todayAction: "今日、深呼吸を3回するか、5分だけ何も考えない時間を作る。",
    popularity: 46,
  },
  {
    id: "q021",
    text: "少にして学べば、則ち壮にして為すことあり。",
    authorId: "kaibara-ekken",
    category: "learning",
    tags: ["学び", "継続"],
    worryTags: ["persistence"],
    modernTranslation: "若いうちに学んでおけば、壮年になったときに大きな仕事を成し遂げることができる。",
    background:
      "益軒自身、生涯にわたり学び続け、70歳を過ぎてからも多くの著作を残した。若年期の学びが将来の土台になるという教育観を繰り返し説いた。",
    modernApplication:
      "リスキリングや生涯学習の重要性を先取りした考え方。今の小さな学びの積み重ねが、将来のキャリアの選択肢を広げる。",
    todayAction: "今日、5分だけでも新しいことを学ぶ時間を作ってみる。",
    popularity: 37,
  },
  {
    id: "q022",
    text: "怒りをおさえ、欲を塞ぐは、身を養う道なり。",
    authorId: "kaibara-ekken",
    category: "life",
    tags: ["感情", "自制"],
    worryTags: ["work_relationships"],
    modernTranslation: "怒りの感情を抑え、過度な欲望を戒めることが、健やかな心身を保つ道である。",
    background:
      "『養生訓』では感情のコントロールが健康維持の重要な要素として位置づけられている。怒りは体を損ない、過度な欲は心を乱すとし、感情との付き合い方を説いた。",
    modernApplication:
      "アンガーマネジメントの発想そのもの。カッとなった瞬間に一呼吸置く習慣が、人間関係のトラブルを未然に防ぐ。",
    todayAction: "今日イラっとした瞬間があれば、口を開く前に一度深呼吸する。",
    popularity: 34,
  },

  // 上杉鷹山
  {
    id: "q023",
    text: "為せば成る　為さねば成らぬ　何事も　成らぬは人の　為さぬなりけり。",
    authorId: "uesugi-yozan",
    category: "learning",
    tags: ["行動", "実行力"],
    worryTags: ["courage"],
    modernTranslation:
      "やろうとすれば何事も成し遂げられる。成し遂げられないのは、その人がやろうとしないからにほかならない。",
    background:
      "財政破綻寸前の米沢藩を立て直す際、鷹山が藩士たちを鼓舞するために詠んだ和歌とされる。自ら質素な生活を実践し、率先垂範で改革を進めた姿勢の象徴。",
    modernApplication:
      "組織改革やチャレンジの場面で、リーダー自らが行動で示すことの重要性を伝える言葉。「できない理由」より「やる方法」を考える姿勢の後押しになる。",
    todayAction: "今日、先延ばしにしていた小さな行動を一つ、実際にやってみる。",
    popularity: 90,
  },
  {
    id: "q024",
    text: "国家は先祖より子孫へ伝え候国家にして、我私すべき物にはこれ無く候。",
    authorId: "uesugi-yozan",
    category: "business",
    tags: ["経営", "継承"],
    worryTags: ["confidence"],
    modernTranslation:
      "藩というものは先祖から子孫へと受け継がれていく公のものであり、自分一人が私物化してよいものではない。",
    background:
      "鷹山が藩主の座を譲る際に伝えたとされる訓戒。藩主という地位を私利私欲のためではなく、後世へつなぐための預かりものと捉える公共の精神を示している。",
    modernApplication:
      "経営者やリーダーが、自分の代の利益だけでなく次世代への継承を意識する「サステナブル経営」やファミリービジネスの理念に通じる。",
    todayAction: "今日の仕事の一つを、自分の後任や次の世代が困らないように整理・記録してみる。",
    popularity: 31,
  },
  {
    id: "q025",
    text: "してみせて、言って聞かせて、させてみる。",
    authorId: "uesugi-yozan",
    category: "relationships",
    tags: ["指導", "教育"],
    worryTags: ["work_relationships"],
    modernTranslation: "まず自分がやって見せ、次に言葉で説明し、最後に相手に実際にやらせてみることが指導の要諦である。",
    background:
      "鷹山が藩政改革の中で家臣を育てる際に重んじたとされる指導法。後に山本五十六の言葉としても有名になったが、江戸期の指導哲学として鷹山にも通じる考え方が伝えられている。",
    modernApplication:
      "OJTや後輩指導における基本原則。説明だけで終わらせず、手本を見せ、実践させることで人は育つという考え方は現代のマネジメント研修でも重視されている。",
    todayAction: "今日、後輩や同僚に一つ、口で説明する前にまず自分がやって見せる。",
    popularity: 42,
  },

  // 補足の農民格言・追加
  {
    id: "q026",
    text: "実るほど頭を垂れる稲穂かな。",
    authorId: "ninomiya-sontoku",
    category: "life",
    tags: ["謙虚", "成長"],
    worryTags: ["confidence"],
    modernTranslation: "稲穂は実れば実るほど、重みでその頭を低く垂れるものだ。人も成長するほど謙虚であるべきだ。",
    background:
      "江戸期の農村社会で広く伝えられた格言で、農作業を通じて人生訓を見出す精神を尊徳も重んじた。実力をつけた者ほど謙虚さを失わないことの尊さを説いている。",
    modernApplication:
      "実績を積んだリーダーほど謙虚な姿勢を保つことが、周囲からの信頼につながるという教訓。成功体験が驕りに変わらないよう自戒する視点。",
    todayAction: "今日、成果を誰かのおかげだと考え、感謝の言葉を一つ添えてみる。",
    popularity: 53,
  },
];
