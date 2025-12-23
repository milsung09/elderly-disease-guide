// ---- Data: 사용자가 준 조사 내용 기반(7개 질환) ----
const DISEASES = {
  alzheimers: {
    name: "알츠하이머",
    cause: [
      "정확한 원인은 아직 규명되지 않음",
      "노화에 따른 뇌 변화 + 유전/환경/생활습관 요인의 복합 작용으로 추정"
    ],
    symptoms: [
      "초기: 기억력 저하가 흔함",
      "단어 찾기 어려움, 시각·공간 감각 문제",
      "판단력/추론 능력 저하 등 인지 기능 전반의 저하"
    ],
    current: [
      "완치법은 없음",
      "약물(NMDA 수용체 길항제 등)로 일부 환자에서 기억/사고력의 일시적 향상 또는 안정",
      "불면·우울·불안·초조 등 행동·심리 증상은 환경 조절/정서적 안정 + 필요 시 약물(항우울제/항정신병제/항불안제 등)"
    ],
    developing: [
      "아밀로이드 베타 플라크를 겨냥한 신약 개발(플라크 표적화로 독성 감소를 기대)",
      "예: 아두카누맙(인지 악화 억제 22% 보고, 부작용 큼), 레카네맙(인지 악화 억제 27% 보고, 부작용 상대적으로 낮음)",
      "타우 단백질(인산화 등) 표적 임상 연구",
      "기존 의약품 재활용(예: 당뇨병 약의 치매 치료 가능성 탐색)"
    ]
  },

  parkinsons: {
    name: "파킨슨병",
    cause: [
      "뇌 흑색질 신경세포 소실",
      "신경세포가 소실되는 정확한 이유는 불명(유전/환경 요인으로 추정)"
    ],
    symptoms: [
      "손·발 떨림으로 시작하는 경우가 많음",
      "움직임이 느려져 일상생활이 어려움",
      "작은 보폭 보행, 근육 경직/긴장",
      "균형·수면 문제, 우울·불안 등 정신적 증상 동반 가능"
    ],
    current: [
      "완치법은 없음(증상 완화 중심)",
      "물리치료: 경직/관절 통증 완화",
      "언어치료: 말하기·삼키기 훈련/보조기술",
      "약물치료: 레보도파, 도파민 작용제, MAO-B 억제제 등"
    ],
    developing: [
      "광유전학: 빛으로 특정 신경세포 활성 조절(광섬유 등 전달 방식 개선이 과제)",
      "DREADD: 특정 수용체를 발현시킨 신경세포에만 약물이 작용하도록 설계 → 부작용 감소 기대"
    ]
  },

  osteoporosis: {
    name: "골다공증",
    cause: [
      "유전/개인 병력(가족력, 50세 이후 골절 등)",
      "영양소 부족(칼슘 흡수 장애, 비타민 D 결핍 포함)",
      "약물 복용, 흡연/과음, 호르몬 변화, 운동 부족 등"
    ],
    symptoms: [
      "초기에는 눈에 띄는 증상이 거의 없음",
      "척추 압박골절로 키 감소가 나타날 수 있음",
      "손목/척추/대퇴골 골절이 잦고, 경미한 충격에도 골절 위험 증가",
      "골절 회복이 어려워 통증 및 이동성 저하 가능"
    ],
    current: [
      "생활습관: 규칙적 운동, 건강한 식사, 금연/금주",
      "골밀도가 많이 떨어진 경우 약물 치료",
      "골흡수 억제제(예: 비스포스포네이트, RANKL 차단제 등)",
      "골생성 촉진제(예: 부갑상선호르몬 합성 버전, 스클레로스틴 억제 약물)"
    ],
    developing: [
      "데노수맙(프롤리아 등) 바이오시밀러 개발 경쟁",
      "비임상 단계에서 동등 효력 확인 사례 보고(추가 안전성/임상 검증 필요)"
    ]
  },

  ckd: {
    name: "신장질환(만성콩팥병)",
    cause: [
      "당뇨병, 고혈압",
      "사구체 질환, 다낭콩팥질환, 요로 폐쇄 등"
    ],
    symptoms: [
      "부종, 고혈압",
      "심부전, 요독증, 빈혈 등",
      "치료하지 않으면 심혈관 질환 또는 말기 신부전으로 진행 가능"
    ],
    current: [
      "원인 질환(당뇨/고혈압 등) 우선 치료",
      "저염식, 적절한 단백질 섭취, 금연, 체중/전해질 관리 등",
      "말기 신부전 단계에서는 투석 또는 신장이식 필요"
    ],
    developing: [
      "이온농도분극 현상을 이용한 소형 복막투석기 개발",
      "투석액을 외부에서 연속 정화·재생해 대량 교체를 줄이고 휴대형 인공신장 가능성",
      "원천기술 확보 단계(제품화/안전성/임상/인허가 과제)"
    ]
  },

  knee_oa: {
    name: "무릎관절염",
    cause: [
      "노화로 관절 연골이 닳아 손상",
      "전신적 위험인자(연령/성별/비만/유전/호르몬 변화 등)",
      "국소적 위험인자(관절 생역학 변화, 손상, 과도한 활동 등)"
    ],
    symptoms: [
      "무릎 관절 통증",
      "관절 주변 부종",
      "굴곡 어려움/강직",
      "염증 동반 가능"
    ],
    current: [
      "수술: 관절내시경, 교정 절골술, 인공관절치환술 등",
      "약물(주사) 치료: 연골 주사, 뼈 주사, DNA 주사, 증식 치료 주사 등으로 통증/염증 조절"
    ],
    developing: [
      "유도만능줄기세포(iPS) 기반 무릎 연골 세포 배양/치료 연구",
      "임상 연구 단계이며 상용화까지 기술·규제·안전성 검증 과제"
    ]
  },

  ihd: {
    name: "허혈성 심질환",
    cause: [
      "관상동맥에 지방/세포 덩어리가 달라붙어 동맥경화판 형성 → 혈관이 좁아짐",
      "체중 증가/흡연 등이 진행을 가속할 수 있음"
    ],
    symptoms: [
      "흉통(가슴 중앙이 조이듯), 통증이 어깨/목으로 퍼질 수 있음",
      "숨참, 식은땀, 심하면 실신"
    ],
    current: [
      "항혈소판제, 이상지질혈증약, 항고혈압제 등으로 위험 조절",
      "스텐트 삽입 등 시술로 혈관을 넓힘",
      "관상동맥우회술(다른 혈관을 빌려 관상동맥에 이식)"
    ],
    developing: [
      "직접교차분화(직접리프로그래밍) 기반 치료 연구",
      "동물모델에서 신생혈관 형성 유도 및 관류 회복 향상 보고(추가 검증 필요)"
    ]
  },

  colon_cancer: {
    name: "대장암",
    cause: [
      "유전적 요인(약 10~30%, 비교적 이른 나이에 발병하는 경우 포함)",
      "동물성 지방/육류(특히 붉은 고기) 섭취",
      "비만 → 인슐린 저항성 및 IGF-1 증가로 위험 증가 가능"
    ],
    symptoms: [
      "초기에는 증상이 없는 경우가 많음",
      "배변 습관 변화(설사/변비), 혈변/점액변",
      "복통/복부 팽만, 식욕부진/소화불량, 피로감 등"
    ],
    current: [
      "내시경적 치료",
      "수술적 치료",
      "항암화학요법(보조적/고식적), 방사선치료(필요 시 병행)"
    ],
    developing: [
      "CT-P70: 항체-약물접합체(ADC) 치료제 연구",
      "cMET 표적 고형암에서 종양 억제 효과 보고(전임상/독성 등 단계에서 안전성 확인 사례)"
    ]
  }
};

// ---- Helpers ----
function getParam(key){
  const url = new URL(window.location.href);
  return url.searchParams.get(key);
}
function renderBullets(items){
  return `<ul>${items.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`;
}
function escapeHtml(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

(function init(){
  const key = getParam("d");
  const disease = DISEASES[key] || null;

  const titleEl = document.getElementById("diseaseTitle");
  const msgBox = document.getElementById("messageBox");
  const msgTitle = document.getElementById("messageTitle");
  const msgBody = document.getElementById("messageBody");
  const closeBtn = document.getElementById("closeMsg");

  if(!disease){
    titleEl.textContent = "질환을 찾을 수 없습니다";
    return;
  }
  titleEl.textContent = disease.name;

  // 기본 상태: 메시지 창은 숨김(요구사항)
  msgBox.classList.add("is-hidden");

  // 왼쪽 4개 상자 클릭 시 메시지 창 표시
  document.querySelectorAll(".sideItem").forEach(btn => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.section;
      let label = "";
      let content = [];
      if(section === "cause"){ label = "원인"; content = disease.cause; }
      if(section === "symptoms"){ label = "증상"; content = disease.symptoms; }
      if(section === "current"){ label = "현재 치료법"; content = disease.current; }
      if(section === "developing"){ label = "개발 중인 치료법"; content = disease.developing; }

      msgTitle.textContent = label;
      msgBody.innerHTML = renderBullets(content);

      msgBox.classList.remove("is-hidden");
      msgBox.scrollIntoView({behavior:"smooth", block:"start"});
    });
  });

  closeBtn.addEventListener("click", () => {
    msgBox.classList.add("is-hidden");
  });
})();
