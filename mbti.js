const questions = [
    { q: "你更倾向于？", opt0: "与朋友聚会社交", opt1: "独自安静思考", dim: "EI" },
    { q: "你获取信息的方式更偏向于？", opt0: "通过感官和经验", opt1: "通过想象和直觉", dim: "SN" },
    { q: "做决策时，你更看重？", opt0: "逻辑和客观事实", opt1: "情感和人际关系", dim: "TF" },
    { q: "你更喜欢哪种生活方式？", opt0: "有计划有条理", opt1: "灵活随性", dim: "JP" },
    { q: "在团队中，你通常是？", opt0: "积极发言的领导者", opt1: "安静倾听的观察者", dim: "EI" },
    { q: "学习新事物时，你更关注？", opt0: "具体的细节和事实", opt1: "整体的概念和可能性", dim: "SN" },
    { q: "当与人意见不合时，你会？", opt0: "直接表达观点并辩论", opt1: "考虑对方感受委婉表达", dim: "TF" },
    { q: "对于日程安排，你倾向于？", opt0: "提前规划好一切", opt1: "随遇而安灵活调整", dim: "JP" },
    { q: "你如何为重要事件做准备？", opt0: "与人讨论获取建议", opt1: "独自思考制定计划", dim: "EI" },
    { q: "你更相信？", opt0: "已被证实的经验", opt1: "直觉和预感", dim: "SN" },
    { q: "评价他人时，你更看重？", opt0: "能力和效率", opt1: "善良和真诚", dim: "TF" },
    { q: "面对最后期限，你通常？", opt0: "提前完成留有余地", opt1: "在压力下高效完成", dim: "JP" },
    { q: "社交活动后你通常感觉？", opt0: "精力充沛", opt1: "需要休息恢复", dim: "EI" },
    { q: "解决问题时，你更倾向于？", opt0: "按步骤分析", opt1: "尝试多种可能性", dim: "SN" },
    { q: "团队合作中，你更关注？", opt0: "任务完成的质量", opt1: "成员间的和谐", dim: "TF" },
    { q: "你更喜欢的工作环境是？", opt0: "稳定且有明确规则", opt1: "灵活且充满变化", dim: "JP" },
    { q: "你喜欢的交流方式是？", opt0: "面对面交谈", opt1: "文字沟通", dim: "EI" },
    { q: "你对未来的态度是？", opt0: "基于现实情况规划", opt1: "充满憧憬和想象", dim: "SN" },
    { q: "做决定时，你会？", opt0: "理性分析利弊", opt1: "考虑他人感受", dim: "TF" },
    { q: "你如何处理意外事件？", opt0: "尽快恢复原有计划", opt1: "顺其自然随机应变", dim: "JP" }
];

const personalities = {
    ISTJ: { name: "实干家", desc: "务实、负责、可靠，是值得信赖的执行者。", traits: ["可靠", "务实", "负责", "传统"] },
    ISFJ: { name: "守护者", desc: "温暖、体贴、乐于助人，善于照顾他人。", traits: ["温暖", "体贴", "忠诚", "细心"] },
    INFJ: { name: "咨询师", desc: "深刻、有洞察力，善于理解他人和未来趋势。", traits: ["深刻", "理想主义", "善解人意", "有远见"] },
    INTJ: { name: "战略家", desc: "独立、果断、富有远见，善于制定和执行计划。", traits: ["独立", "果断", "理性", "远见"] },
    ISTP: { name: "手艺人", desc: "灵活、实际、善于动手解决问题。", traits: ["灵活", "实际", "冷静", "机敏"] },
    ISFP: { name: "艺术家", desc: "敏感、优雅、富有创造力，热爱生活。", traits: ["敏感", "优雅", "温和", "有创造力"] },
    INFP: { name: "调停者", desc: "理想主义、善良、富有同情心。", traits: ["理想主义", "善良", "真诚", "温和"] },
    INTP: { name: "思考者", desc: "聪明、好奇、善于分析，追求知识。", traits: ["聪明", "好奇", "逻辑", "独立"] },
    ESTP: { name: "企业家", desc: "精力充沛、务实、善于社交和行动。", traits: ["精力充沛", "务实", "乐观", "果断"] },
    ESFP: { name: "表演者", desc: "热情、活泼、善于与人交往。", traits: ["热情", "活泼", "友善", "外向"] },
    ENFP: { name: "倡导者", desc: "热情、富有想象力、善于激励他人。", traits: ["热情", "创意", "乐观", "善于表达"] },
    ENTP: { name: "辩论家", desc: "机智、好奇、善于挑战和创新。", traits: ["机智", "好奇", "敏捷", "创新"] },
    ESTJ: { name: "管理者", desc: "组织能力强、务实、善于管理和决策。", traits: ["组织能力强", "务实", "果断", "负责"] },
    ESFJ: { name: "执政官", desc: "热情、负责、善于与人合作。", traits: ["热情", "负责", "友善", "组织"] },
    ENFJ: { name: "教育家", desc: "善于领导、鼓舞人心、关心他人成长。", traits: ["善于领导", "热情", "有魅力", "关怀"] },
    ENTJ: { name: "指挥官", desc: "果断、有领导力、善于战略规划。", traits: ["果断", "领导力", "自信", "战略"] }
};

const compatibility = {
    ISTJ: [{ type: "ISFJ", match: 85, desc: "互相理解，稳定可靠" }, { type: "ESTJ", match: 80, desc: "共同的价值观" }, { type: "ISTP", match: 75, desc: "互补的技能" }],
    ISFJ: [{ type: "ISTJ", match: 85, desc: "温暖和谐的关系" }, { type: "ESFJ", match: 80, desc: "相似的价值观" }, { type: "ISFP", match: 75, desc: "互相支持" }],
    INFJ: [{ type: "INFP", match: 90, desc: "灵魂伴侣般的理解" }, { type: "INTJ", match: 85, desc: "深刻的思想交流" }, { type: "ENFJ", match: 80, desc: "共同的理想" }],
    INTJ: [{ type: "INFJ", match: 85, desc: "思想上的共鸣" }, { type: "ENTJ", match: 80, desc: "战略合作伙伴" }, { type: "INTP", match: 75, desc: "理性的交流" }],
    ISTP: [{ type: "ESTP", match: 85, desc: "共同的行动力" }, { type: "ISTJ", match: 75, desc: "互补的性格" }, { type: "ISFP", match: 80, desc: "默契的配合" }],
    ISFP: [{ type: "ESFP", match: 85, desc: "共同享受生活" }, { type: "ISFJ", match: 75, desc: "互相照顾" }, { type: "ISTP", match: 80, desc: "和谐的搭档" }],
    INFP: [{ type: "INFJ", match: 90, desc: "心灵相通" }, { type: "ENFP", match: 85, desc: "共同的理想主义" }, { type: "INTP", match: 80, desc: "思想的火花" }],
    INTP: [{ type: "ENTP", match: 85, desc: "智力的碰撞" }, { type: "INTJ", match: 75, desc: "理性的交流" }, { type: "INFP", match: 80, desc: "互补的性格" }],
    ESTP: [{ type: "ISTP", match: 85, desc: "行动派组合" }, { type: "ESFP", match: 80, desc: "充满活力" }, { type: "ESTJ", match: 75, desc: "务实的搭档" }],
    ESFP: [{ type: "ISFP", match: 85, desc: "快乐的伙伴" }, { type: "ESTP", match: 80, desc: "活力四射" }, { type: "ESFJ", match: 75, desc: "热情的组合" }],
    ENFP: [{ type: "INFP", match: 85, desc: "理想主义伙伴" }, { type: "ENFJ", match: 80, desc: "鼓舞人心的组合" }, { type: "ENTP", match: 75, desc: "创意的碰撞" }],
    ENTP: [{ type: "INTP", match: 85, desc: "思想的交锋" }, { type: "ENTJ", match: 80, desc: "创新的搭档" }, { type: "ENFP", match: 75, desc: "充满创意" }],
    ESTJ: [{ type: "ISTJ", match: 80, desc: "稳固的组合" }, { type: "ESFJ", match: 85, desc: "务实的团队" }, { type: "ESTP", match: 75, desc: "行动力组合" }],
    ESFJ: [{ type: "ISFJ", match: 80, desc: "温暖的团队" }, { type: "ESTJ", match: 85, desc: "和谐的搭档" }, { type: "ESFP", match: 75, desc: "热情洋溢" }],
    ENFJ: [{ type: "INFJ", match: 80, desc: "理想的组合" }, { type: "ENFP", match: 80, desc: "鼓舞人心" }, { type: "ENTJ", match: 75, desc: "领导的搭档" }],
    ENTJ: [{ type: "INTJ", match: 80, desc: "战略联盟" }, { type: "ENTP", match: 80, desc: "创新组合" }, { type: "ESTJ", match: 75, desc: "高效团队" }]
};

let currentQuestion = 0;
let scores = { EI: 0, SN: 0, TF: 0, JP: 0 };

function startTest() {
    document.getElementById('intro').style.display = 'none';
    document.getElementById('test').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question').textContent = q.q;
    document.getElementById('opt0').textContent = q.opt0;
    document.getElementById('opt1').textContent = q.opt1;
    document.getElementById('current').textContent = currentQuestion + 1;
    document.getElementById('total').textContent = questions.length;
    updateProgress();
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress').style.width = progress + '%';
}

function selectAnswer(answer) {
    const q = questions[currentQuestion];
    if (answer === 0) {
        scores[q.dim]++;
    } else {
        scores[q.dim]--;
    }
    
    currentQuestion++;
    if (currentQuestion >= questions.length) {
        showResult();
    } else {
        loadQuestion();
    }
}

function calculateType() {
    const E = scores.EI > 0 ? 'E' : 'I';
    const S = scores.SN > 0 ? 'S' : 'N';
    const T = scores.TF > 0 ? 'T' : 'F';
    const J = scores.JP > 0 ? 'J' : 'P';
    return E + S + T + J;
}

function showResult() {
    const type = calculateType();
    const person = personalities[type];
    const matches = compatibility[type];
    
    document.getElementById('personality-type').textContent = type;
    document.getElementById('type-name').textContent = person.name;
    document.getElementById('description').textContent = person.desc;
    
    const traitsDiv = document.getElementById('traits');
    traitsDiv.innerHTML = person.traits.map(t => `<span class="trait">${t}</span>`).join('');
    
    const matchesDiv = document.getElementById('matches');
    matchesDiv.innerHTML = matches.map(m => `
        <div class="match-item">
            <span class="match-type">${m.type}</span>
            <span class="match-desc">${m.desc}</span>
            <div class="match-bar">
                <div class="match-fill" style="width: ${m.match}%"></div>
            </div>
            <span class="match-percent">${m.match}%</span>
        </div>
    `).join('');
    
    document.getElementById('test').style.display = 'none';
    document.getElementById('result').style.display = 'block';
}

function restartTest() {
    currentQuestion = 0;
    scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
    document.getElementById('result').style.display = 'none';
    document.getElementById('intro').style.display = 'block';
}