const schedule = [
    {
        date: "12.28",
        day: "월요일",
        candidates: [
            {
                name: "카샤카노바 엘쟈타 알렉세예브나",
                russian: "Кашаканова Эльзята Алексеевна",
                moscow: "09:30",
                korea: "15:30",
                kr: "엘쟈타_이력서.pdf",
                ru: "Эльзята резюме(1).pdf"
            },
            {
                name: "막심 보브로프 (Bobrov & Partners)",
                russian: "Максим Бобров",
                position: "변호사",
                moscow: "11:00",
                korea: "17:00",
                kr: "Bobrov & Partners_이력서.pdf",
                ru: "Bobrov & Partners.pdf"
            },
            {
                name: "다닐 이바노비치 카르푸시킨",
                russian: "Карпушкин Данил Иванович",
                moscow: "13:00",
                korea: "19:00",
                kr: "다닐_이력서 (1).pdf",
                ru: "Карпушкин Данил Иванович.pdf"
            },
            {
                name: "스네구르 니키타",
                russian: "Снегур Никита",
                moscow: "14:00",
                korea: "20:00",
                kr: "니키타_이력서 (1).pdf",
                ru: "СнегурНикита_резюме.pdf"
            }
        ]
    }
];

const pending = [
    {
        name: "바가우트디노바 레나타 아자토브나",
        russian: "Багаутдинова Рената Азатовна",
        kr: "레나타_이력서.pdf",
        ru: "Багаутдинова Рената Азатовна.pdf"
    },
    {
        name: "비류코프 아르툠",
        russian: "Бирюков Артём Дмитриевич",
        kr: "아르툠_이력서.pdf",
        ru: "Бирюков Артём Дмитриевич.pdf"
    },
    {
        name: "플라시코바 아리나",
        russian: "Плашкова Арина",
        kr: "아리나_이력서.pdf",
        ru: "Арина.pdf"
    }
];

const downloadIcon = `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.7"
         stroke-linecap="round"
         stroke-linejoin="round">
        <path d="M12 3v12"/>
        <path d="m7 10 5 5 5-5"/>
        <path d="M5 16v4h14v-4"/>
    </svg>
`;

function resumeRow(label, filename) {
    const path = "resumes/" + encodeURIComponent(filename);
    const viewer = "viewer.html?file=" + encodeURIComponent(filename);

    return `
        <div class="resume-row">
            <span>${label}</span>

            <div class="resume-actions">
                <a href="${viewer}">
                    보기
                </a>

                <a href="${path}"
                   download
                   title="다운로드"
                   aria-label="${label} 다운로드">
                    ${downloadIcon}
                </a>
            </div>
        </div>
    `;
}

function candidateCard(person, isPending = false) {
    return `
        <article class="candidate-card">

            <h3 class="candidate-name">
                ${person.name}
            </h3>

            <p class="candidate-name-ru">
                ${person.russian}
            </p>

            <p class="candidate-position">
                채용 직무:
                <span>${person.position || "이커머스 담당자 (E-commerce Marketplace Manager) 매니저"}</span>
            </p>

            ${isPending || !person.moscow ? `
                <p class="pending-text">
                    면접 시간 조율 중입니다.
                </p>
            ` : `
                <div class="time-info">

                    <div class="time-row">
                        <span>모스크바 시간</span>
                        <strong>${person.moscow}</strong>
                    </div>

                    <div class="time-row">
                        <span>한국 시간</span>
                        <strong>${person.korea}</strong>
                    </div>

                </div>
            `}

            ${resumeRow("한국어 이력서", person.kr)}
            ${resumeRow("러시아어 원본", person.ru)}

        </article>
    `;
}

const container = document.getElementById("candidate-list");

container.innerHTML = schedule.map(group => `
    <section class="date-section">

        <div class="date-header">

            <div class="date-title">
                <h2>${group.date}</h2>
                <span class="weekday">${group.day}</span>
            </div>

            <span class="count">
                면접 ${group.candidates.length}명
            </span>

        </div>

        <div class="candidate-grid">
            ${group.candidates.map(person =>
                candidateCard(person)
            ).join("")}
        </div>

    </section>
`).join("");

container.innerHTML += `
    <section class="pending-section">

        <div class="date-header">
            <h2>면접 일정 조율 중</h2>
            <span class="count">${pending.length}명</span>
        </div>

        <p style="
            font-size: 13px;
            color: #64748b;
            line-height: 1.6;
            margin: 0 0 14px;
        ">
            아리나 복귀 일정에 맞춰 나머지 지원자들의 면접 일정을 조율 중입니다.
        </p>

        <div class="candidate-grid">
            ${pending.map(person =>
                candidateCard(person, true)
            ).join("")}
        </div>

    </section>
`;
