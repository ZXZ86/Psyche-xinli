// ========== 灵魂颜色测试数据 ==========

// 当前语言
let currentLang = 'zh';

// 多语言翻译 - UI文本
const TRANSLATIONS = {
    zh: {
        loader_text: '正在唤醒你的灵魂...',
        title_main: '灵魂颜色测试',
        title_sub: 'Discover Your Soul Color',
        desc_line1: '每一个灵魂都有属于自己的颜色',
        desc_line2: '温柔的✨ 热烈的🔥 宁静的🌙 自由的🌊',
        desc_highlight: '你的灵魂是什么颜色呢？',
        feature_questions: '精选题库',
        feature_random: '随机10道测试',
        feature_report: '专属解读报告',
        btn_start: '开始探索',
        cover_tip: '本测试仅供娱乐参考，愿它能带给你片刻温柔',
        quiz_tip: '请选择最符合你当下感受的答案',
        btn_copy: '复制结果',
        btn_restart: '重新测试',
        advice_title: '💌 给你的一封信',
        result_type_label: '你的灵魂颜色是',
        question_prefix: 'Question',
        toast_copied: '已复制到剪贴板',
        toast_copy_success: '复制成功！快去分享吧 ✨',
        toast_copy_fail: '复制失败，请手动复制',
        copy_header: '【灵魂颜色测试】',
        copy_result_header: '你的灵魂颜色是：',
        copy_personality: '性格解读',
        copy_traits: '你的特质',
        copy_letter: '给你的一封信',
        copy_from: '来自灵魂颜色测试'
    },
    en: {
        loader_text: 'Awakening your soul...',
        title_main: 'Soul Color Test',
        title_sub: 'Discover Your Soul Color',
        desc_line1: 'Every soul has its own color',
        desc_line2: 'Gentle ✨ Passionate 🔥 Serene 🌙 Free 🌊',
        desc_highlight: 'What color is your soul?',
        feature_questions: 'Curated Questions',
        feature_random: 'Random 10 Q&A',
        feature_report: 'Personal Report',
        btn_start: 'Begin Journey',
        cover_tip: 'This test is for entertainment only. May it bring you peace.',
        quiz_tip: 'Choose the answer that best describes your feeling',
        btn_copy: 'Copy Result',
        btn_restart: 'Retake Test',
        advice_title: '💌 A Letter For You',
        result_type_label: 'Your Soul Color Is',
        question_prefix: 'Question',
        toast_copied: 'Copied to clipboard',
        toast_copy_success: 'Copied! Share it now ✨',
        toast_copy_fail: 'Copy failed, please copy manually',
        copy_header: '[Soul Color Test]',
        copy_result_header: 'Your soul color is:',
        copy_personality: 'Personality Analysis',
        copy_traits: 'Your Traits',
        copy_letter: 'A Letter For You',
        copy_from: 'From Soul Color Test'
    }
};

// 题目英文翻译映射
const QUESTIONS_EN = {
    1: { text: "What's the first thing you want to do on a weekend morning?", options: [
        "Stay in bed and listen to soft music, enjoy the tranquility",
        "Go out for a lively brunch with friends",
        "Brew coffee and read a few pages of a book",
        "Grab your camera and walk around to capture inspiration"
    ]},
    2: { text: "How do you usually deal with upsetting moments?", options: [
        "Talk to someone you trust and express your feelings",
        "Go out with friends to distract yourself with fun",
        "Stay alone quietly and sort out your thoughts",
        "Do something you love to naturally lift your mood"
    ]},
    3: { text: "At a party, what role do you usually play?", options: [
        "Someone who listens quietly in the corner",
        "The organizer who energizes the crowd",
        "The gentle one who cares about everyone's feelings",
        "Chatty and sociable, can talk to anyone"
    ]},
    4: { text: "Choose your ideal pace of life?", options: [
        "Stable and routine, with a sense of security",
        "Colorful and full of endless possibilities",
        "Slow and relaxed, savoring every moment",
        "Free and unrestrained, not defined by others"
    ]},
    5: { text: "Which scene heals you the most?", options: [
        "By the window on a rainy day, wrapped in a blanket with tea and a book",
        "On sunny grass, laughing and running with friends",
        "At sunset by the sea, alone watching the shimmering water",
        "Walking through city lights late at night, aimlessly wandering"
    ]},
    6: { text: "When a friend is in trouble, what's your first reaction?", options: [
        "Empathize with their feelings and offer comfort",
        "Encourage them to cheer up and bring positive energy",
        "Help them analyze the problem and find solutions rationally",
        "Take them to do something fun to distract them"
    ]},
    7: { text: "At work or study, which state do you enjoy most?", options: [
        "Deep focus, mastering a field thoroughly",
        "Team collaboration, sparking new ideas together",
        "Organized and efficient, getting everything done right",
        "Moments of inspiration when creativity flows"
    ]},
    8: { text: "Which description best matches how others see you?", options: [
        "Warm, considerate and understanding",
        "Sunny, cheerful and energetic",
        "Steady, reliable and logical",
        "Fun, spontaneous and imaginative"
    ]},
    9: { text: "If you could describe your inner self with a color, which would you choose?", options: [
        "Cherry blossom pink — gentle and delicate",
        "Sunset orange — warm and passionate",
        "Lake blue — calm and profound",
        "Forest green — free and lively"
    ]},
    10: { text: "How do you feel about the future?", options: [
        "Looking forward to beautiful encounters and warmth",
        "Full of drive, wanting to try everything",
        "Plan well and move forward steadily",
        "Stay curious and embrace unknown possibilities"
    ]},
    11: { text: "When facing a major life decision, you usually...", options: [
        "Listen to your inner voice, feel which choice brings peace",
        "Act decisively, trust your intuition",
        "Gather extensive information and analyze pros and cons",
        "Weigh things carefully, seek advice from trusted people"
    ]},
    12: { text: "Which social style best describes you?", options: [
        "Slow to warm up but sincere, once familiar you talk about anything",
        "Quick to connect, can bond with anyone instantly",
        "Selective about friends, value depth over quantity",
        "Lively and playful, the life of the party"
    ]},
    13: { text: "In team work, what role do you usually take?", options: [
        "The coordinator, looking after everyone's feelings",
        "The driver, pushing the team forward",
        "The thinker, generating ideas and analyzing problems",
        "The creator, providing novel approaches"
    ]},
    14: { text: "Which activity relaxes you most?", options: [
        "Crafting, drawing or writing something",
        "Dining and chatting with friends",
        "Reading, attending lectures or learning new skills",
        "Solo walks, daydreaming or meditation"
    ]},
    15: { text: "When you have a great idea, you...", options: [
        "Refine it in your mind first, then share with others",
        "Speak it out immediately, collisions may spark more",
        "Feel whether it truly resonates with you first",
        "Start trying it right away, improve as you go"
    ]},
    16: { text: "How do you usually react when someone compliments you?", options: [
        "A bit embarrassed, but warmed inside",
        "Accept it happily, express thanks confidently",
        "Analyze rationally whether you truly deserve it",
        "Respond politely, but don't care much inside"
    ]},
    17: { text: "If you could choose a superpower, what would it be?", options: [
        "Mind reading — understand what others truly think",
        "Teleportation — go anywhere you want",
        "Future sight — make the wisest choices",
        "Time pause — give yourself more time to think and create"
    ]},
    18: { text: "How do you typically express emotions?", options: [
        "Reserved and restrained, not good at expressing",
        "Direct and outward, feelings show on your face",
        "Gentle and delicate, considerate of others",
        "Changeable and fun, emotions come and go quickly"
    ]},
    19: { text: "What's your ideal work environment?", options: [
        "Harmonious relationships where everyone respects each other",
        "Fast-paced, full of challenges and excitement",
        "Quiet and focused, for deep thinking and creating",
        "Relaxed and free, encouraging innovation and expression"
    ]},
    20: { text: "When facing criticism, your first reaction is?", options: [
        "A bit hurt, but will reflect on yourself",
        "Somewhat unconvinced, but can adjust quickly",
        "Accept it calmly, analyze whether it's reasonable",
        "Don't care much, just be yourself"
    ]},
    21: { text: "Which drink best represents your attitude toward life?", options: [
        "Warm honey water — gentle and nourishing",
        "Iced sparkling water — energetic and refreshing",
        "Rich black coffee — focused and steady",
        "A crafted cocktail — versatile and fun"
    ]},
    22: { text: "In reading preferences, you prefer...", options: [
        "Healing essays or emotional books",
        "Biographies or motivational books",
        "Philosophy, history or science books",
        "Novels, poetry or art collections"
    ]},
    23: { text: "Your dressing style is closer to...", options: [
        "Soft and feminine, prefer gentle tones",
        "Sporty and energetic, comfortable and free",
        "Minimal and low-key, value quality",
        "Distinctive and unique, like special designs"
    ]},
    24: { text: "If you could describe your life philosophy in one word, it would be?", options: [
        "Treat with gentleness",
        "Live to the fullest",
        "Think and seek truth",
        "Create freely"
    ]},
    25: { text: "When meeting new people, you usually...", options: [
        "Smile and nod, get to know them slowly",
        "Start a conversation proactively, introduce yourself warmly",
        "Observe them first, then decide whether to deepen the connection",
        "Improvise, chat as it comes"
    ]},
    26: { text: "Your attitude toward something uninteresting is?", options: [
        "Although not interested, still take it seriously",
        "Don't want to force yourself, might refuse",
        "Learn about it first, there might be new discoveries",
        "Follow your heart, decide based on mood"
    ]},
    27: { text: "In a close relationship, what matters most to you?", options: [
        "Mutual understanding and tolerance",
        "Growing together and inspiring each other",
        "Shared values and spiritual resonance",
        "Freshness and freedom"
    ]},
    28: { text: "What's your ideal weekend arrangement?", options: [
        "Warm gathering with family and friends",
        "Attend events, try new things",
        "Alone time to study and improve yourself",
        "Wander freely, seek inspiration"
    ]},
    29: { text: "If you were to give a friend a gift, you'd choose?", options: [
        "A handwritten card or handmade item",
        "Fun experience activity tickets",
        "Practical and meaningful books",
        "Unique creative trinkets"
    ]},
    30: { text: "When night falls quietly, what do you do most often?", options: [
        "Write in a journal, organize your thoughts",
        "Watch shows or play games to relax",
        "Think about life, plan for the future",
        "Listen to music, draw or create"
    ]}
};

// 结果英文翻译
const RESULTS_EN = {
    P: {
        title: "Gentle Rose Quartz",
        subtitle: "Your inner self is as warm as spring sunshine, gentle yet strong",
        description: [
            "You are someone with a soft heart yet unshakeable resolve. Like cherry blossoms quietly blooming in spring, your exterior is gentle as water, but your inner self has its own rhythm and determination.",
            "You possess a delicate emotional radar that keenly senses the feelings of those around you. Your warmth isn't a blazing fire, but rather the perfect spring breeze — comfortable and reassuring. People feel understood and accepted when they're with you."
        ],
        traits: ["Gentle", "Empathetic", "Good Listener", "Inner Strength", "Tolerant"],
        advice: "Dear you, the world becomes better because of your gentleness. Please remember to take care of yourself too — your heart deserves to be treated with tenderness. When you feel tired, allow yourself to rest. You deserve all the beauty in this world. Remember: gentleness isn't weakness, it's the greatest strength. 💗"
    },
    S: {
        title: "Sunny Amber",
        subtitle: "You are a little sun with your own light, illuminating everyone around you",
        description: [
            "You are energetic and passionate. Like the first ray of morning sunlight, you bring warmth and energy to those around you.",
            "You have a positive and optimistic outlook, good at finding beauty in life's small moments. You are the most radiant presence in a crowd, always infecting others with your smiles and enthusiasm. Remember to recharge yourself too — your energy isn't an endless source."
        ],
        traits: ["Enthusiastic", "Vibrant", "Optimistic", "Infectious", "Courageous"],
        advice: "Dear you, your light brightens the lives of many. But remember, even the sun needs to rest sometimes. When you feel depleted, don't force yourself to keep shining. Allow yourself to be vulnerable, allow yourself to rest — you are already beautiful enough, no need to burn constantly. 🌟"
    },
    B: {
        title: "Serene Deep Blue",
        subtitle: "Your inner self is like the deep ocean, calm and full of wisdom",
        description: [
            "You are calm, reserved, and thoughtful. Like the deep ocean, the surface may be still but inside lies rich thoughts and wisdom.",
            "You have sharp insight and clear logical thinking, good at finding direction in complex situations. Your steadiness makes you trustworthy, your thinking earns admiration. But don't forget — occasionally letting emotions surface is also a kind of wisdom."
        ],
        traits: ["Steady", "Thoughtful", "Logical", "Rational", "Trustworthy"],
        advice: "Dear you, while wandering the world of rationality, don't forget to occasionally let the tides of emotion rise to the surface. Emotions aren't your opposite — they're part of your completeness. Allow yourself to be less rational sometimes, and you'll discover more beauty in life. 🌙"
    },
    M: {
        title: "Free Mint",
        subtitle: "Your soul is free as the wind, full of endless possibilities",
        description: [
            "You are free-spirited and creative. Like a fresh mint breeze, you always bring unexpected surprises and inspiration.",
            "You have rich imagination and keen intuition, always seeing possibilities others miss. You don't like being constrained and shine brightest in free spaces. Your creativity and ideas often leave people in awe."
        ],
        traits: ["Free-spirited", "Creative", "Intuitive", "Imaginative", "Adventurous"],
        advice: "Dear you, the world is more wonderful because of your free soul. Please bravely chase your inspiration and dreams, don't be limited by others' expectations. Your uniqueness is your charm. May you forever keep this freedom and passion. ✨"
    }
};

// 完整题库 - 30道题
const FULL_QUESTIONS = [
    {
        id: 1,
        text: "周末的清晨醒来，你最想做的第一件事是？",
        options: [
            { text: "窝在被窝里听首轻音乐，享受宁静", scores: { P: 2, M: 1 } },
            { text: "出门约朋友吃个热闹的早午餐", scores: { S: 2, P: 1 } },
            { text: "泡杯咖啡，读几页最近在读的书", scores: { B: 2, M: 1 } },
            { text: "背起相机去附近走走，记录灵感", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 2,
        text: "遇到烦心事时，你通常怎么度过？",
        options: [
            { text: "找信任的人倾诉，把情绪说出来", scores: { P: 2, S: 1 } },
            { text: "约朋友出去玩，用快乐转移注意力", scores: { S: 2, M: 1 } },
            { text: "一个人安静待着，慢慢理清思绪", scores: { B: 2, P: 1 } },
            { text: "做点喜欢的事，让心情自然好起来", scores: { M: 2, B: 1 } }
        ]
    },
    {
        id: 3,
        text: "在一个聚会上，你通常是怎样的角色？",
        options: [
            { text: "安静角落里倾听他人的人", scores: { B: 2, P: 1 } },
            { text: "带动气氛的组织者", scores: { S: 2, M: 1 } },
            { text: "照顾每个人感受的温柔担当", scores: { P: 2, S: 1 } },
            { text: "随心聊天，和谁都能聊得来", scores: { M: 2, P: 1 } }
        ]
    },
    {
        id: 4,
        text: "选择一种理想的生活节奏？",
        options: [
            { text: "安稳规律，有足够的安全感", scores: { B: 2, P: 1 } },
            { text: "丰富多彩，充满各种可能", scores: { S: 2, M: 1 } },
            { text: "慢慢悠悠，享受当下每一刻", scores: { P: 2, M: 1 } },
            { text: "自由随性，不被定义和束缚", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 5,
        text: "以下哪种场景最让你感到治愈？",
        options: [
            { text: "雨天窗边，裹着毛毯喝茶看书", scores: { P: 2, B: 1 } },
            { text: "阳光草地，和好友嬉笑奔跑", scores: { S: 2, M: 1 } },
            { text: "海边落日，独自欣赏波光粼粼", scores: { B: 2, P: 1 } },
            { text: "深夜城市灯火，漫步漫无目的", scores: { M: 2, B: 1 } }
        ]
    },
    {
        id: 6,
        text: "朋友遇到困难，你的第一反应是？",
        options: [
            { text: "共情他们的感受，给予安慰", scores: { P: 2 } },
            { text: "鼓励他们振作，带来正能量", scores: { S: 2 } },
            { text: "帮他们理性分析问题和出路", scores: { B: 2 } },
            { text: "陪他们做点开心的事转移注意力", scores: { M: 2 } }
        ]
    },
    {
        id: 7,
        text: "在工作或学习中，你更享受哪种状态？",
        options: [
            { text: "专注深入，钻研透彻一个领域", scores: { B: 2, P: 1 } },
            { text: "团队协作，碰撞出新的想法", scores: { S: 2, M: 1 } },
            { text: "有序高效，把每件事都安排妥当", scores: { P: 2, B: 1 } },
            { text: "灵感迸发，创意不断涌现的时刻", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 8,
        text: "别人眼中的你，更接近哪种描述？",
        options: [
            { text: "温柔体贴，善解人意", scores: { P: 2 } },
            { text: "阳光开朗，充满活力", scores: { S: 2 } },
            { text: "沉稳可靠，逻辑清晰", scores: { B: 2 } },
            { text: "有趣随性，富有想象力", scores: { M: 2 } }
        ]
    },
    {
        id: 9,
        text: "如果用一种颜色形容你的内心，你会选？",
        options: [
            { text: "樱花粉 —— 温柔细腻", scores: { P: 2 } },
            { text: "落日橙 —— 温暖热烈", scores: { S: 2 } },
            { text: "湖水蓝 —— 平静深邃", scores: { B: 2 } },
            { text: "森林绿 —— 自由灵动", scores: { M: 2 } }
        ]
    },
    {
        id: 10,
        text: "面对未来，你的心态更偏向？",
        options: [
            { text: "期待美好的遇见和温暖", scores: { P: 2, S: 1 } },
            { text: "充满干劲，想要尝试一切", scores: { S: 2, M: 1 } },
            { text: "做好规划，稳步前行", scores: { B: 2, P: 1 } },
            { text: "保持好奇，拥抱未知可能", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 11,
        text: "面对人生重大决定时，你通常会？",
        options: [
            { text: "倾听内心的声音，感受哪个选择更安心", scores: { P: 2, M: 1 } },
            { text: "果断行动，相信自己的直觉", scores: { S: 2, M: 1 } },
            { text: "收集大量信息，理性分析利弊", scores: { B: 2 } },
            { text: "反复权衡，听从信任之人的建议", scores: { P: 2, B: 1 } }
        ]
    },
    {
        id: 12,
        text: "以下哪种描述最接近你的社交风格？",
        options: [
            { text: "慢热但真诚，一旦熟悉就无话不谈", scores: { P: 2, B: 1 } },
            { text: "自来熟，和谁都能迅速打成一片", scores: { S: 2, M: 1 } },
            { text: "有选择性地交友，重视深度而非数量", scores: { B: 2, P: 1 } },
            { text: "活泼跳脱，是朋友圈中的气氛担当", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 13,
        text: "在团队合作中，你更常扮演的角色是？",
        options: [
            { text: "协调者，关注每个人的感受和参与度", scores: { P: 2 } },
            { text: "推动者，带动团队向前冲", scores: { S: 2 } },
            { text: "思考者，负责出主意和分析问题", scores: { B: 2 } },
            { text: "创意者，提供新颖的想法和方案", scores: { M: 2 } }
        ]
    },
    {
        id: 14,
        text: "以下哪种活动最让你感到放松？",
        options: [
            { text: "做手工、画画或写点东西", scores: { M: 2, P: 1 } },
            { text: "约朋友聚餐、聊天", scores: { S: 2, P: 1 } },
            { text: "阅读、听讲座或学习新技能", scores: { B: 2, M: 1 } },
            { text: "独自散步、发呆或冥想", scores: { P: 2, B: 1 } }
        ]
    },
    {
        id: 15,
        text: "当你有一个好主意时，你会？",
        options: [
            { text: "先在脑子里完善构思，再和别人分享", scores: { B: 2, M: 1 } },
            { text: "立刻说出来，说不定能碰撞出更多火花", scores: { S: 2, M: 1 } },
            { text: "先感受这个想法是否让自己心动", scores: { P: 2, M: 1 } },
            { text: "立刻动手尝试，边做边完善", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 16,
        text: "别人赞美你时，你的反应通常是？",
        options: [
            { text: "有点不好意思，但内心很温暖", scores: { P: 2 } },
            { text: "开心接受，自信表达感谢", scores: { S: 2 } },
            { text: "理性分析自己是否真的值得", scores: { B: 2 } },
            { text: "礼貌回应，内心其实不太在意", scores: { M: 2 } }
        ]
    },
    {
        id: 17,
        text: "如果可以选择一种超能力，你会选？",
        options: [
            { text: "读心术 —— 理解他人真正的想法", scores: { P: 2, B: 1 } },
            { text: "瞬间移动 —— 想去哪就去哪", scores: { S: 2, M: 1 } },
            { text: "预知未来 —— 做出最明智的选择", scores: { B: 2, P: 1 } },
            { text: "时间暂停 —— 给自己更多思考和创作时间", scores: { M: 2, B: 1 } }
        ]
    },
    {
        id: 18,
        text: "你的情绪表达方式通常是？",
        options: [
            { text: "含蓄内敛，不太擅长表达", scores: { B: 2, P: 1 } },
            { text: "直接外露，喜怒哀乐都写在脸上", scores: { S: 2, M: 1 } },
            { text: "温和细腻，会照顾他人感受", scores: { P: 2 } },
            { text: "多变有趣，情绪来得快去得也快", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 19,
        text: "理想的工作环境是？",
        options: [
            { text: "人际关系和谐，大家彼此尊重", scores: { P: 2 } },
            { text: "节奏明快，充满挑战和刺激", scores: { S: 2 } },
            { text: "安静专注，能深度思考和创作", scores: { B: 2 } },
            { text: "氛围轻松自由，鼓励创新和表达", scores: { M: 2 } }
        ]
    },
    {
        id: 20,
        text: "面对批评时，你的第一反应是？",
        options: [
            { text: "有些受伤，但会反省自己", scores: { P: 2, B: 1 } },
            { text: "有点不服气，但很快能调整", scores: { S: 2, M: 1 } },
            { text: "冷静接收，理性分析是否有理", scores: { B: 2 } },
            { text: "不太在意，做自己就好", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 21,
        text: "以下哪种饮品最能代表你的生活态度？",
        options: [
            { text: "温热的蜂蜜水 —— 温润滋养", scores: { P: 2 } },
            { text: "冰爽的气泡水 —— 活力无限", scores: { S: 2 } },
            { text: "醇厚的黑咖啡 —— 沉稳专注", scores: { B: 2 } },
            { text: "调制的鸡尾酒 —— 百变有趣", scores: { M: 2 } }
        ]
    },
    {
        id: 22,
        text: "在阅读偏好上，你更喜欢？",
        options: [
            { text: "治愈系散文或情感类书籍", scores: { P: 2 } },
            { text: "传记或励志类书籍", scores: { S: 2 } },
            { text: "哲学、历史或科普类书籍", scores: { B: 2 } },
            { text: "小说、诗歌或艺术创作集", scores: { M: 2 } }
        ]
    },
    {
        id: 23,
        text: "你的穿衣风格更接近？",
        options: [
            { text: "温柔甜美，偏爱柔和色调", scores: { P: 2 } },
            { text: "活力运动，舒适自在", scores: { S: 2 } },
            { text: "简约低调，注重质感", scores: { B: 2 } },
            { text: "个性鲜明，喜欢独特设计", scores: { M: 2 } }
        ]
    },
    {
        id: 24,
        text: "如果用一个词形容你的生活哲学，那是？",
        options: [
            { text: "温柔以待", scores: { P: 2 } },
            { text: "活出精彩", scores: { S: 2 } },
            { text: "思考求真", scores: { B: 2 } },
            { text: "自由创造", scores: { M: 2 } }
        ]
    },
    {
        id: 25,
        text: "遇到新朋友时，你通常会？",
        options: [
            { text: "微笑点头，慢慢熟悉", scores: { P: 2, B: 1 } },
            { text: "主动搭话，热情介绍自己", scores: { S: 2, M: 1 } },
            { text: "观察对方，再决定是否深交", scores: { B: 2, P: 1 } },
            { text: "即兴发挥，聊到哪算哪", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 26,
        text: "面对一件不感兴趣的事，你的态度是？",
        options: [
            { text: "虽然不感兴趣，但也会认真对待", scores: { P: 2, B: 1 } },
            { text: "不太想勉强自己，可能会拒绝", scores: { S: 2, M: 1 } },
            { text: "先了解看看，说不定会有新发现", scores: { B: 2, M: 1 } },
            { text: "随心而动，看心情决定", scores: { M: 2, S: 1 } }
        ]
    },
    {
        id: 27,
        text: "在亲密关系中，你最看重的是？",
        options: [
            { text: "彼此理解、互相包容", scores: { P: 2 } },
            { text: "共同成长、互相激励", scores: { S: 2 } },
            { text: "价值观契合、思想共鸣", scores: { B: 2 } },
            { text: "新鲜感和自由度", scores: { M: 2 } }
        ]
    },
    {
        id: 28,
        text: "你觉得最理想的周末安排是？",
        options: [
            { text: "与家人朋友温馨相聚", scores: { P: 2 } },
            { text: "参加活动，尝试新鲜事物", scores: { S: 2 } },
            { text: "独处学习，充实自己", scores: { B: 2 } },
            { text: "随心漫游，寻找灵感", scores: { M: 2 } }
        ]
    },
    {
        id: 29,
        text: "如果要送给朋友一件礼物，你会选择？",
        options: [
            { text: "亲手写的贺卡或手工", scores: { P: 2 } },
            { text: "有趣的体验活动门票", scores: { S: 2 } },
            { text: "实用且有意义的书籍", scores: { B: 2 } },
            { text: "独特创意的小物件", scores: { M: 2 } }
        ]
    },
    {
        id: 30,
        text: "夜深人静时，你最常做的事是？",
        options: [
            { text: "写写日记，整理思绪", scores: { P: 2, B: 1 } },
            { text: "追剧或打游戏放松", scores: { S: 2, M: 1 } },
            { text: "思考人生，规划未来", scores: { B: 2, P: 1 } },
            { text: "听音乐、画画或创作", scores: { M: 2, P: 1 } }
        ]
    }
];

// 当前测试题目（从完整题库中随机抽取）
let currentQuestions = [];

// 结果数据
const RESULTS = {
    P: {
        title: "温柔粉晶",
        subtitle: "你的内心如春日暖阳，温柔而有力量",
        emoji: "🌸",
        gradient: "linear-gradient(135deg, #ffd6e7 0%, #ffb8d6 50%, #e8d5f5 100%)",
        blobs: ["#ffb8d6", "#ffd1dc"],
        description: [
            "你是一个内心柔软却异常坚定的人。像春日里悄然绽放的樱花，外表温柔似水，内心却有自己的节奏和坚持。",
            "你拥有细腻的情感雷达，能敏锐感知身边人的情绪变化。你的温暖不是热烈的火焰，而是恰到好处的春风——让人舒适，令人安心。在你身边，人们总觉得被理解、被接纳。"
        ],
        traits: ["温柔细腻", "富有同理心", "善于倾听", "内心坚定", "懂得包容"],
        advice: "亲爱的你，世界因为你的温柔而变得更好。请记得也要好好照顾自己，你的内心需要被温柔对待。当你感到疲惫时，允许自己停下来歇一歇，你值得所有美好。记住：温柔不是软弱，而是一种最强大的力量。💗"
    },
    S: {
        title: "阳光琥珀",
        subtitle: "你是自带光芒的小太阳，照亮身边每一个人",
        emoji: "☀️",
        gradient: "linear-gradient(135deg, #ffe4d4 0%, #ffd6e7 50%, #fff4d4 100%)",
        blobs: ["#ffd0b8", "#ffe4d4"],
        description: [
            "你是一个活力四射、热情洋溢的人。像清晨第一缕阳光，总能给身边人带来温暖和能量。",
            "你拥有积极乐观的人生态度，善于发现生活中的美好。在人群中，你是那个最耀眼的存在，总能用笑容和热情感染他人。你的能量不是无穷无尽的源泉，请记得也要给自己一些时间充电。"
        ],
        traits: ["热情开朗", "充满活力", "乐观积极", "富有感染力", "勇于尝试"],
        advice: "亲爱的你，你的光芒照亮了很多人的生活。但请记住，太阳也有需要休息的时候。当你感到能量不足时，不要勉强自己继续发光。允许自己脆弱，允许自己停下来，因为你本身就很美好，不需要时刻燃烧。🌟"
    },
    B: {
        title: "宁静深蓝",
        subtitle: "你的内心如深邃海洋，沉稳而充满智慧",
        emoji: "🌊",
        gradient: "linear-gradient(135deg, #c8e6f5 0%, #e8d5f5 50%, #d4f0e0 100%)",
        blobs: ["#a8d4f0", "#c8e6f5"],
        description: [
            "你是一个沉静内敛、善于思考的人。像深邃的海洋，表面平静，内心却蕴藏着丰富的思想和智慧。",
            "你拥有敏锐的洞察力和清晰的逻辑思维，善于在复杂的情境中找到方向。你的沉稳让人信赖，你的思考让人敬佩。但别忘了，偶尔让情感浮出水面，也是一种智慧。"
        ],
        traits: ["沉稳内敛", "善于思考", "逻辑清晰", "理性冷静", "值得信赖"],
        advice: "亲爱的你，在理性的世界里遨游的同时，也别忘了偶尔让感性的潮水涌上心头。情感不是你的对立面，而是你完整的一部分。允许自己偶尔不那么理性，你会发现生活更多的美好。🌙"
    },
    M: {
        title: "自由薄荷",
        subtitle: "你的灵魂自由如风，充满无限可能",
        emoji: "🍃",
        gradient: "linear-gradient(135deg, #d4f0e0 0%, #e8d5f5 50%, #ffe4d4 100%)",
        blobs: ["#b8e6cc", "#d4f0e0"],
        description: [
            "你是一个自由灵动、富有创意的人。像一阵清新的薄荷风，总是带来意想不到的惊喜和灵感。",
            "你拥有丰富的想象力和敏锐的直觉，总能看到别人看不到的可能性。你不喜欢被束缚，在自由的空间里最能绽放光芒。你的创意和想法常常让人眼前一亮。"
        ],
        traits: ["自由灵动", "富有创意", "直觉敏锐", "充满想象", "敢于探索"],
        advice: "亲爱的你，世界因为有你这样的自由灵魂而更加精彩。请勇敢地追逐你的灵感和梦想，不要被他人的期待所限制。你的独特性正是你的魅力所在。愿你永远保有这份自由和热爱。✨"
    }
};

// ========== 应用状态 ==========
const state = {
    currentQuestion: 0,
    scores: { P: 0, S: 0, B: 0, M: 0 },
    selectedOption: null
};

// Fisher-Yates 洗牌算法
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// 从完整题库中随机抽取指定数量的题目
function getRandomQuestions(count) {
    const shuffled = shuffleArray(FULL_QUESTIONS);
    return shuffled.slice(0, count);
}

// ========== DOM 元素 ==========
const dom = {
    loader: document.getElementById('loader'),
    app: document.getElementById('app'),
    coverPage: document.getElementById('cover-page'),
    quizPage: document.getElementById('quiz-page'),
    resultPage: document.getElementById('result-page'),
    
    btnStart: document.getElementById('btn-start'),
    btnCopy: document.getElementById('btn-copy'),
    btnRestart: document.getElementById('btn-restart'),
    
    progressFill: document.getElementById('progress-fill'),
    currentNum: document.getElementById('current-num'),
    totalNum: document.getElementById('total-num'),
    
    questionCard: document.getElementById('question-card'),
    questionNumber: document.getElementById('question-number'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    
    resultBg: document.getElementById('result-bg'),
    resultContent: document.getElementById('result-content'),
    resultEmoji: document.getElementById('result-emoji'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    resultDesc1: document.getElementById('result-desc-1'),
    resultDesc2: document.getElementById('result-desc-2'),
    resultTraits: document.getElementById('result-traits'),
    resultAdvice: document.getElementById('result-advice'),
    copyText: document.getElementById('copy-text'),
    toastText: document.querySelector('.toast-text'),
    
    langSwitcher: document.getElementById('lang-switcher'),
    langBtns: document.querySelectorAll('.lang-btn'),
    
    toast: document.getElementById('toast')
};

// ========== 语言切换函数 ==========
function setLanguage(lang) {
    currentLang = lang;
    
    // 保存用户选择
    try {
        localStorage.setItem('soulColor_lang', lang);
    } catch(e) {}
    
    // 更新 HTML lang 属性
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    
    // 更新页面标题
    document.title = lang === 'en' 
        ? 'Soul Color Test · Discover Your Inner Self' 
        : '灵魂颜色测试 · 发现真实的自己';
    
    // 更新按钮状态
    dom.langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // 更新所有带 data-i18n 的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });
    
    // 更新 Toast 默认文字
    if (TRANSLATIONS[lang]) {
        dom.toastText.textContent = TRANSLATIONS[lang].toast_copied;
    }
    
    // 如果在答题页，重新渲染当前题目
    if (dom.quizPage.classList.contains('active') && currentQuestions.length > 0) {
        renderQuestion(state.currentQuestion);
    }
    
    // 如果在结果页，重新渲染结果（不触发动画）
    if (dom.resultPage.classList.contains('active')) {
        // 重新计算并显示结果
        let maxDim = 'P';
        let maxScore = state.scores.P;
        for (const dim of ['S', 'B', 'M']) {
            if (state.scores[dim] > maxScore) {
                maxScore = state.scores[dim];
                maxDim = dim;
            }
        }
        showResultWithDim(maxDim, true);
    }
}

// 初始化语言设置
function initLanguage() {
    let savedLang = 'zh';
    try {
        savedLang = localStorage.getItem('soulColor_lang') || 'zh';
    } catch(e) {}
    
    if (savedLang === 'en') {
        setLanguage('en');
    }
}

// ========== 初始化 ==========
document.addEventListener('DOMContentLoaded', () => {
    // 加载动画
    setTimeout(() => {
        dom.loader.classList.add('fade-out');
        dom.app.classList.remove('hidden');
    }, 800);
    
    // 初始化语言（恢复用户选择或默认中文）
    initLanguage();
    
    // 绑定事件
    dom.btnStart.addEventListener('click', startQuiz);
    dom.btnCopy.addEventListener('click', copyResult);
    dom.btnRestart.addEventListener('click', restartQuiz);
    
    // 绑定语言切换
    dom.langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });
});

// ========== 功能函数 ==========

function startQuiz() {
    // 从30道完整题库中随机抽取10道
    currentQuestions = getRandomQuestions(10);
    dom.totalNum.textContent = currentQuestions.length;
    switchPage('quiz');
    renderQuestion(0);
}

function renderQuestion(index) {
    state.currentQuestion = index;
    state.selectedOption = null;
    
    const question = currentQuestions[index];
    const total = currentQuestions.length;
    const progress = ((index + 1) / total) * 100;
    
    // 更新进度
    dom.progressFill.style.width = progress + '%';
    dom.currentNum.textContent = index + 1;
    
    // 获取当前语言的题目文本
    let questionText = question.text;
    let optionTexts = question.options.map(o => o.text);
    
    if (currentLang === 'en' && QUESTIONS_EN[question.id]) {
        questionText = QUESTIONS_EN[question.id].text;
        optionTexts = QUESTIONS_EN[question.id].options;
    }
    
    // 更新题目
    const prefix = TRANSLATIONS[currentLang].question_prefix;
    dom.questionNumber.textContent = `${prefix} ${String(index + 1).padStart(2, '0')}`;
    dom.questionText.textContent = questionText;
    
    // 重新触发动画
    dom.questionCard.style.animation = 'none';
    dom.questionCard.offsetHeight;
    dom.questionCard.style.animation = '';
    
    // 渲染选项
    dom.optionsContainer.innerHTML = '';
    question.options.forEach((option, optIndex) => {
        const item = document.createElement('div');
        item.className = 'option-item';
        item.innerHTML = `
            <div class="option-indicator"></div>
            <div class="option-text">${optionTexts[optIndex]}</div>
        `;
        item.addEventListener('click', () => selectOption(optIndex, item));
        dom.optionsContainer.appendChild(item);
    });
}

function selectOption(index, element) {
    // 移除其他选中状态
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 选中当前
    element.classList.add('selected');
    state.selectedOption = index;
    
    // 记录答案
    const option = currentQuestions[state.currentQuestion].options[index];
    state.scores.P += option.scores.P || 0;
    state.scores.S += option.scores.S || 0;
    state.scores.B += option.scores.B || 0;
    state.scores.M += option.scores.M || 0;
    
    // 延迟进入下一题，展示选中反馈
    setTimeout(() => {
        if (state.currentQuestion < currentQuestions.length - 1) {
            renderQuestion(state.currentQuestion + 1);
        } else {
            showResult();
        }
    }, 600);
}

function showResult() {
    switchPage('result');
    
    // 计算得分最高的维度
    let maxDim = 'P';
    let maxScore = state.scores.P;
    for (const dim of ['S', 'B', 'M']) {
        if (state.scores[dim] > maxScore) {
            maxScore = state.scores[dim];
            maxDim = dim;
        }
    }
    
    showResultWithDim(maxDim);
}

// 根据维度显示结果（支持语言切换）
function showResultWithDim(maxDim, skipAnimation) {
    const result = RESULTS[maxDim];
    const resultEn = RESULTS_EN[maxDim];
    
    // 设置背景渐变
    dom.resultBg.style.background = result.gradient;
    
    // 设置 blob 颜色
    const blobs = document.querySelectorAll('.result-blob, .result-blob-2');
    if (blobs[0]) blobs[0].style.background = `linear-gradient(135deg, ${result.blobs[0]}, ${result.blobs[1]})`;
    if (blobs[1]) blobs[1].style.background = `linear-gradient(135deg, ${result.blobs[1]}, ${result.blobs[0]})`;
    
    // 根据语言选择结果内容
    let title, subtitle, desc1, desc2, traits, advice;
    
    if (currentLang === 'en' && resultEn) {
        title = resultEn.title;
        subtitle = resultEn.subtitle;
        desc1 = resultEn.description[0];
        desc2 = resultEn.description[1];
        traits = resultEn.traits;
        advice = resultEn.advice;
    } else {
        title = result.title;
        subtitle = result.subtitle;
        desc1 = result.description[0];
        desc2 = result.description[1];
        traits = result.traits;
        advice = result.advice;
    }
    
    // 设置结果内容
    dom.resultEmoji.textContent = result.emoji;
    dom.resultTitle.textContent = title;
    dom.resultSubtitle.textContent = subtitle;
    dom.resultDesc1.textContent = desc1;
    dom.resultDesc2.textContent = desc2;
    dom.resultAdvice.textContent = advice;
    
    // 渲染特质标签
    dom.resultTraits.innerHTML = '';
    traits.forEach(trait => {
        const tag = document.createElement('span');
        tag.className = 'trait-tag';
        tag.textContent = trait;
        dom.resultTraits.appendChild(tag);
    });
    
    // 重新触发动画（仅首次显示时）
    if (!skipAnimation) {
        dom.resultContent.style.animation = 'none';
        dom.resultContent.offsetHeight;
        dom.resultContent.style.animation = '';
    }
}

function copyResult() {
    const result = getCurrentResultText();
    const t = TRANSLATIONS[currentLang];
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(result).then(() => {
            showToast(t.toast_copy_success);
        }).catch(() => {
            fallbackCopy(result);
        });
    } else {
        fallbackCopy(result);
    }
}

function fallbackCopy(text) {
    const t = TRANSLATIONS[currentLang];
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showToast(t.toast_copy_success);
    } catch (e) {
        showToast(t.toast_copy_fail);
    }
    document.body.removeChild(textarea);
}

function getCurrentResultText() {
    const t = TRANSLATIONS[currentLang];
    const traitsText = Array.from(dom.resultTraits.querySelectorAll('.trait-tag'))
        .map(trait => trait.textContent).join(' · ');
    
    return `${t.copy_header}\n\n` +
           `${t.copy_result_header}${dom.resultTitle.textContent} ${dom.resultEmoji.textContent}\n` +
           `${dom.resultSubtitle.textContent}\n\n` +
           `—— ${t.copy_personality} ——\n` +
           `${dom.resultDesc1.textContent}\n\n` +
           `${dom.resultDesc2.textContent}\n\n` +
           `—— ${t.copy_traits} ——\n` +
           `${traitsText}\n\n` +
           `—— ${t.copy_letter} ——\n` +
           `${dom.resultAdvice.textContent}\n\n` +
           `—— ${t.copy_from}`;
}

function showToast(message) {
    dom.toastText.textContent = message;
    dom.toast.classList.add('show');
    setTimeout(() => {
        dom.toast.classList.remove('show');
        dom.toastText.textContent = TRANSLATIONS[currentLang].toast_copied;
    }, 2000);
}

function restartQuiz() {
    // 重置状态
    state.currentQuestion = 0;
    state.scores = { P: 0, S: 0, B: 0, M: 0 };
    state.selectedOption = null;
    
    // 切回首页
    switchPage('cover');
    
    // 重置结果页背景
    dom.resultBg.style.background = '';
    
    // 重置进度条
    dom.progressFill.style.width = '10%';
    window.scrollTo(0, 0);
}

function switchPage(target) {
    const pages = {
        cover: dom.coverPage,
        quiz: dom.quizPage,
        result: dom.resultPage
    };
    
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
    });
    
    pages[target].classList.add('active');
}
