// Embedded Turtle Data (based on provided curi.ttl)
const ttlData = `
@prefix edu: <http://example.org/elementary-education/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

# --- Classes ---
edu:CurriculumSubject rdfs:label "교과" .
edu:AchievementStandard rdfs:label "성취기준" .

# --- Subjects ---
edu:Korean rdfs:label "국어" ; a edu:CurriculumSubject .
edu:SocialStudies rdfs:label "사회" ; a edu:CurriculumSubject .
edu:Science rdfs:label "과학" ; a edu:CurriculumSubject .
edu:PhysicalEducation rdfs:label "체육" ; a edu:CurriculumSubject .

# --- Standards (Korean) ---
edu:ST_2K0101 edu:code "[2국01-01]" ; edu:subject edu:Korean ; rdfs:label "중요한 내용이나 일이 일어난 순서를 고려하며 듣고 말한다." .
edu:ST_2K0102 edu:code "[2국01-02]" ; edu:subject edu:Korean ; rdfs:label "바르고 고운 말로 서로의 감정을 나누며 듣고 말한다." .
edu:ST_2K0103 edu:code "[2국01-03]" ; edu:subject edu:Korean ; rdfs:label "상대의 말을 집중하여 듣고 말차례를 지키며 대화한다." .
edu:ST_2K0104 edu:code "[2국01-04]" ; edu:subject edu:Korean ; rdfs:label "자신의 경험이나 생각을 바른 자세로 발표한다." .
edu:ST_2K0105 edu:code "[2국01-05]" ; edu:subject edu:Korean ; rdfs:label "듣기와 말하기에 관심과 흥미를 가진다." .
edu:ST_2K0201 edu:code "[2국02-01]" ; edu:subject edu:Korean ; rdfs:label "글자, 단어, 문장, 짧은 글을 정확하게 소리 내어 읽는다." .
edu:ST_2K0202 edu:code "[2국02-02]" ; edu:subject edu:Korean ; rdfs:label "의미가 잘 드러나도록 문장과 짧은 글을 알맞게 띄어 읽는다." .
edu:ST_2K0203 edu:code "[2국02-03]" ; edu:subject edu:Korean ; rdfs:label "글을 읽고 중심 내용을 확인한다." .
edu:ST_2K0204 edu:code "[2국02-04]" ; edu:subject edu:Korean ; rdfs:label "인물의 마음이나 생각을 짐작하고 이를 자신과 비교하며 글을 읽는다." .
edu:ST_2K0205 edu:code "[2국02-05]" ; edu:subject edu:Korean ; rdfs:label "읽기에 흥미를 가지고 즐겨 읽는 태도를 지닌다." .

# --- Standards (Social Studies) ---
edu:ST_4S0101 edu:code "[4사01–01]" ; edu:subject edu:SocialStudies ; rdfs:label "주변 여러 장소에서의 경험과 느낌을 다양한 방식으로 표현하고, 장소감을 나누며 서로 존중하는 태도를 지닌다." .
edu:ST_4S0102 edu:code "[4사01–02]" ; edu:subject edu:SocialStudies ; rdfs:label "주변의 여러 장소를 살펴보고, 우리가 사는 곳을 더 살기 좋은 곳으로 만드는 방안을 탐색한다." .
edu:ST_4S0201 edu:code "[4사02-01]" ; edu:subject edu:SocialStudies ; rdfs:label "일상 속에서 시간의 흐름을 경험할 수 있는 사례를 살펴보고, 이를 바탕으로 역사의 시간 개념을 이해한다." .
edu:ST_4S0202 edu:code "[4사02-02]" ; edu:subject edu:SocialStudies ; rdfs:label "오래된 물건이나 자료들을 주변에서 찾아보고, 이를 통해 과거의 모습을 살펴볼 수 있음을 이해한다." .
edu:ST_4S0203 edu:code "[4사02-03]" ; edu:subject edu:SocialStudies ; rdfs:label "지역의 변화상을 보여주는 역사 자료를 분석하여 지역 사람들의 달라진 생활 모습을 파악한다." .
edu:ST_4S0301 edu:code "[4사03-01]" ; edu:subject edu:SocialStudies ; rdfs:label "최근 사회 변화의 양상과 특징을 파악하고, 그로 인해 나타난 생활모습의 변화를 탐색한다." .
edu:ST_4S0302 edu:code "[4사03-02]" ; edu:subject edu:SocialStudies ; rdfs:label "우리 사회에 다양한 문화가 확산되면서 나타나는 긍정적 효과와 문제를 분석하고, 나와 다른 사람이나 집단의 문화를 존중하는 태도를 기른다." .
edu:ST_4S0401 edu:code "[4사04-01]" ; edu:subject edu:SocialStudies ; rdfs:label "옛날 풍습에 대해 알아보고, 오늘날과 비교하여 변화상을 파악한다." .
edu:ST_4S0402 edu:code "[4사04-02]" ; edu:subject edu:SocialStudies ; rdfs:label "옛날부터 오늘날까지 교통의 변화에 따른 이동과 생활 모습의 변화를 이해한다." .
edu:ST_4S0403 edu:code "[4사04-03]" ; edu:subject edu:SocialStudies ; rdfs:label "옛날부터 오늘날까지 통신수단의 변화에 따른 정보 교류와 의사소통 방식의 변화를 설명한다." .

# --- Standards (Science) ---
edu:ST_4SC0101 edu:code "[4과01-01]" ; edu:subject edu:Science ; rdfs:label "일상생활에서 힘과 관련된 현상에 흥미를 갖고, 물체를 밀거나 당길 때 나타나는 현상을 관찰할 수 있다." .
edu:ST_4SC0102 edu:code "[4과01-02]" ; edu:subject edu:Science ; rdfs:label "수평잡기 활동을 통해 물체의 무게를 비교할 수 있다." .
edu:ST_4SC0103 edu:code "[4과01-03]" ; edu:subject edu:Science ; rdfs:label "무게를 정확히 비교하기 위해서는 저울이 필요함을 알고, 저울을 사용해 무게를 비교할 수 있다." .
edu:ST_4SC0104 edu:code "[4과01-04]" ; edu:subject edu:Science ; rdfs:label "지레, 빗면과 같은 도구를 이용하면 물체를 들어 올릴 때 드는 힘의 크기가 달라짐을 알고, 도구가 일상생활에서 어떻게 쓰이는지 조사하여 공유할 수 있다." .
edu:ST_4SC0201 edu:code "[4과02-01]" ; edu:subject edu:Science ; rdfs:label "여러 가지 동물을 관찰하여 특징에 따라 동물을 분류할 수 있다." .
edu:ST_4SC0202 edu:code "[4과02-02]" ; edu:subject edu:Science ; rdfs:label "다양한 환경에 서식하는 동물을 조사하여 동물의 생김새와 생활 방식이 환경과 관련되어 있음을 설명할 수 있다." .
edu:ST_4SC0203 edu:code "[4과02-03]" ; edu:subject edu:Science ; rdfs:label "동물의 특징을 이용하여 일상생활에서 활용할 수 있는 생활용품을 설계하여 협력적으로 소통할 수 있다." .
edu:ST_4SC0301 edu:code "[4과03-01]" ; edu:subject edu:Science ; rdfs:label "여러 가지 식물을 관찰하여 특징에 따라 식물을 분류할 수 있다." .
edu:ST_4SC0302 edu:code "[4과03-02]" ; edu:subject edu:Science ; rdfs:label "다양한 환경에 서식하는 식물을 조사하여 식물의 생김새와 생활 방식이 환경과 관련되어 있음을 설명할 수 있다." .
edu:ST_4SC0303 edu:code "[4과03-03]" ; edu:subject edu:Science ; rdfs:label "식물의 특징을 이용하여 일상생활에서 활용할 수 있는 생활용품을 설계하여 협력적으로 소통할 수 있다." .
edu:ST_4SC0401 edu:code "[4과04-01]" ; edu:subject edu:Science ; rdfs:label "동물의 한살이를 직접 관찰하고, 관찰한 내용을 글과 그림으로 표현할 수 있다." .
edu:ST_4SC0402 edu:code "[4과04-02]" ; edu:subject edu:Science ; rdfs:label "식물이 자라는 데 필요한 조건을 찾는 실험을 설계하여 수행할 수 있다." .
edu:ST_4SC0403 edu:code "[4과04-03]" ; edu:subject edu:Science ; rdfs:label "생물의 한살이 과정을 조사하여 생물에 따라 한살이의 유형이 다양함을 소개하는 자료를 만들어 공유할 수 있다." .

# --- Standards (PhysicalEducation) ---
edu:ST_4PE0101 edu:code "[4체01-01]" ; edu:subject edu:PhysicalEducation ; rdfs:label "운동과 체력의 의미를 이해하고 관계를 파악한다." .
edu:ST_4PE0102 edu:code "[4체01-02]" ; edu:subject edu:PhysicalEducation ; rdfs:label "기본 체력운동의 방법과 절차를 익히며 자신의 수준에 맞는 운동을 시도한다." .
edu:ST_4PE0103 edu:code "[4체01-03]" ; edu:subject edu:PhysicalEducation ; rdfs:label "운동과 건강의 의미를 이해하고 관계를 파악한다." .
edu:ST_4PE0104 edu:code "[4체01-04]" ; edu:subject edu:PhysicalEducation ; rdfs:label "건강을 위한 바른 생활 습관을 이해하고 생활 속에서 규칙적으로 실천한다." .
edu:ST_4PE0105 edu:code "[4체01-05]" ; edu:subject edu:PhysicalEducation ; rdfs:label "자신의 신체적 특징을 긍정적으로 인식하고 운동 계획을 세워 안전하게 활동한다." .
edu:ST_4PE0106 edu:code "[4체01-06]" ; edu:subject edu:PhysicalEducation ; rdfs:label "운동과 건강한 생활 습관 형성에 관심을 갖고 적극적으로 실천한다." .
edu:ST_4PE0201 edu:code "[4체02-01]" ; edu:subject edu:PhysicalEducation ; rdfs:label "스포츠의 의미와 유형을 파악한다." .
edu:ST_4PE0202 edu:code "[4체02-02]" ; edu:subject edu:PhysicalEducation ; rdfs:label "기본 움직임 기술의 의미와 종류를 이해하고 스포츠와의 관계를 파악한다." .
edu:ST_4PE0203 edu:code "[4체02-03]" ; edu:subject edu:PhysicalEducation ; rdfs:label "움직임 요소에 따른 기본 움직임 기술의 수행 방법을 파악하고 시도한다." .
edu:ST_4PE0204 edu:code "[4체02-04]" ; edu:subject edu:PhysicalEducation ; rdfs:label "기본 움직임 기술을 연결한 복합적인 움직임 기술을 파악하고 시도한다." .
edu:ST_4PE0205 edu:code "[4체02-05]" ; edu:subject edu:PhysicalEducation ; rdfs:label "기술형 스포츠에 적합한 기본 움직임 기술을 파악하고 시도한다." .
edu:ST_4PE0206 edu:code "[4체02-06]" ; edu:subject edu:PhysicalEducation ; rdfs:label "전략형 스포츠에 적합한 기본 움직임 기술을 파악하고 시도한다." .
edu:ST_4PE0207 edu:code "[4체02-07]" ; edu:subject edu:PhysicalEducation ; rdfs:label "생태형 스포츠에 적합한 기본 움직임 기술을 파악하고 시도한다." .
edu:ST_4PE0208 edu:code "[4체02-08]" ; edu:subject edu:PhysicalEducation ; rdfs:label "움직임 기술 수행에 자신감을 갖고 적극적으로 시도한다." .
edu:ST_4PE0209 edu:code "[4체02-09]" ; edu:subject edu:PhysicalEducation ; rdfs:label "게임 활동에 최선을 다하고 규칙을 지킨다." .
edu:ST_4PE0210 edu:code "[4체02-10]" ; edu:subject edu:PhysicalEducation ; rdfs:label "다양한 스포츠 환경에 개방적인 태도를 갖고 적극적이고 안전하게 스포츠 활동에 참여한다." .
`;

// Simple parser for the embedded TTL data
function parseTTL(ttl) {
    const nodes = [];
    const edges = [];
    const subjects = {}; // URI -> Name
    const standards = [];

    const lines = ttl.split('\n');

    // 1. Identify Subjects first
    lines.forEach(line => {
        if (line.includes('a edu:CurriculumSubject')) {
            const match = line.match(/(edu:\w+)\s+rdfs:label\s+"([^"]+)"/);
            if (match) {
                const id = match[1];
                const label = match[2];
                subjects[id] = label;
                nodes.push({
                    id: id,
                    label: label,
                    group: 'subject',
                    shape: 'circle',
                    color: '#FFB74D',
                    font: { size: 20, face: 'Gaegu' },
                    margin: 20
                });
            }
        }
    });

    // 2. Identify Standards and Links
    lines.forEach(line => {
        // Matches pattern: ID code "..." ; subject uri ; label "..."
        // Flexible matching since order can vary or be on multiple lines in real TTL, but here simpler.
        // We look for the block. But simplified:
        if (line.includes('edu:code')) {
            const idMatch = line.match(/^(edu:[\w_]+)/);
            const codeMatch = line.match(/edu:code\s+"([^"]+)"/);
            const contentMatch = line.match(/rdfs:label\s+"([^"]+)"/);
            const subjMatch = line.match(/edu:subject\s+(edu:\w+)/);

            if (idMatch && codeMatch && contentMatch && subjMatch) {
                const id = idMatch[1];
                const code = codeMatch[1];
                const content = contentMatch[1];
                const subjectUri = subjMatch[1];

                nodes.push({
                    id: id,
                    label: code,
                    title: content, // Tooltip
                    group: 'standard',
                    fullContent: content, // Custom data
                    shape: 'box',
                    color: '#81D4FA',
                    font: { face: 'Nanum Gothic' }
                });

                edges.push({
                    from: subjectUri,
                    to: id,
                    color: '#B0BEC5'
                });

                standards.push({
                    id: id,
                    code: code,
                    content: content,
                    subjectUri: subjectUri
                });
            }
        }
    });

    return { nodes, edges, subjects, standards };
}

// Global data store
let dataStore = null;

// Initialize Network
function initNetwork() {
    dataStore = parseTTL(ttlData);

    const container = document.getElementById('network-graph');
    const data = {
        nodes: new vis.DataSet(dataStore.nodes),
        edges: new vis.DataSet(dataStore.edges)
    };
    const options = {
        nodes: {
            borderWidth: 2,
            shadow: true
        },
        edges: {
            width: 2,
            shadow: true
        },
        physics: {
            stabilization: false,
            barnesHut: {
                springLength: 150
            }
        },
        interaction: {
            hover: true,
            tooltipDelay: 200
        }
    };

    const network = new vis.Network(container, data, options);

    // Event Graph Click
    network.on("click", function (params) {
        if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            const clickedNode = dataStore.nodes.find(n => n.id === nodeId);
            if (clickedNode && clickedNode.group === 'standard') {
                showInfo(clickedNode.label, clickedNode.fullContent);
            } else if (clickedNode && clickedNode.group === 'subject') {
                showInfo(clickedNode.label, "국가교육과정 정보센터로 이동합니다!");
                window.open('https://ncic.re.kr/inv/org/list.do', '_blank');
            }
        }
    });
}

function showInfo(title, content) {
    const panel = document.getElementById('info-panel');
    document.getElementById('info-title').innerText = title;
    document.getElementById('info-content').innerText = content;
    panel.classList.remove('hidden');
}

function closeInfoPanel() {
    document.getElementById('info-panel').classList.add('hidden');
}

// --- Chatbot Logic ---

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    if (message === "") return;

    appendMessage('user', message);
    input.value = "";

    // Simulate thinking delay
    setTimeout(() => {
        const response = generateResponse(message);
        appendMessage('bot', response);
    }, 600);
}

function appendMessage(sender, text) {
    const history = document.getElementById('chat-history');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerHTML = text; // Allow HTML for breaks
    history.appendChild(msgDiv);
    history.scrollTop = history.scrollHeight;
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function generateResponse(query) {
    // Simple keyword matching
    const q = query.toLowerCase();

    // 1. Check for Subjects
    for (const [uri, name] of Object.entries(dataStore.subjects)) {
        if (q.includes(name)) {
            // List standards for this subject
            const related = dataStore.standards.filter(s => s.subjectUri === uri);
            if (related.length > 0) {
                const list = related.map(s => `<li><b>${s.code}</b>: ${s.content}</li>`).join('');
                return `<b>${name}</b> 교과의 성취기준들을 찾았어!<br><ul style='text-align:left; padding-left: 20px;'>${list}</ul>`;
            }
        }
    }

    // 2. Check for Standard Codes (e.g. 2국01-01)
    const codeMatch = q.match(/[\d]+[가-힣]+[\d]+[-–]?[\d]+/); // Simple regex for standard codes
    if (codeMatch || q.includes('[')) {
        const found = dataStore.standards.find(s => q.includes(s.code) || q.includes(s.code.replace('[', '').replace(']', '')));
        if (found) {
            return `<b>${found.code}</b>의 내용은 다음과 같아:<br>"${found.content}"`;
        }
    }

    // 3. Search Content
    if (q.includes('검색') || q.includes('찾아줘')) {
        const term = q.replace('검색', '').replace('찾아줘', '').trim();
        if (term.length > 0) {
            const results = dataStore.standards.filter(s => s.content.includes(term));
            if (results.length > 0) {
                const list = results.map(s => `<li><b>${s.code}</b>: ${s.content}</li>`).join('');
                return `"${term}"가 포함된 내용을 찾았어:<br><ul>${list}</ul>`;
            } else {
                return `"${term}"에 대한 내용은 못 찾겠어 😢`;
            }
        }
    }

    // Default responses
    if (q.includes('안녕')) return "안녕! 반가워. 무엇을 도와줄까?";
    if (q.includes('고마워')) return "천만에! 언제든 또 물어봐.";

    return "미안해, 무슨 말인지 잘 모르겠어. '국어'나 '[4과01-01]' 처럼 질문해줄래?";
}

// Start
window.onload = initNetwork;
