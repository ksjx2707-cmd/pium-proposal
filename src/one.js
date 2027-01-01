// 1장 요약 (A4 세로). 40쪽 제안서의 숫자나 조건을 고치면 이곳도 함께 고칩니다
const o1h=(n,h,s='')=>`<div class="o1h"><b>${p2(n)}</b><h2>${h}</h2>${s?`<span>${s}</span>`:''}</div>`;
const o1ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const onePage=(d,v)=>`<section class="o1">
<header class="o1t"><div class="o1k"><span>PIUM GEO · {pt}GEO 마케팅 제안서</span><span>${v.H?v.H+' ':''}원장님 귀중</span></div>
<h1>ChatGPT와 Gemini에게 {D:을를} 물을 때,<br><i>우리 {D:은는} 나올까요?</i></h1>
<p>GEO(생성형 AI 검색 최적화)는 AI가 우리 병원을 정확히 읽고, <b>답변의 근거로 인용할 수 있게</b> 만드는 일입니다.</p></header>
<div>${o1h(1,'AI 답변과 예약, 출발점은 GEO입니다')}
<div class="o1g o1g3 o1w">
<div><strong>환자는 AI에게 묻습니다</strong><p>최근 3개월 안에 쓴 사람이<br><b>ChatGPT 58.1%, Gemini 52.2%</b>입니다</p></div>
<div><strong>AI가 예약까지 맡습니다</strong><p>무료 AI 비서 <b>‘모두의 AI’</b>가 나왔고, 대신<br>전화해 예약한 사례도 보도됐습니다</p></div>
<div><strong>그래서 GEO가 먼저입니다</strong><p>답변에 우리 이름이 없으면<br><b>예약 차례도 오기 어렵습니다</b></p></div></div>
<div class="o1q"><b>환자가<br>묻는 말</b><p>“{R}에서 {k} 잘하는 {D} 추천해줘”</p><p>“${d.q[1]}”</p><p>“${d.q[5]}”</p><p>“{R}에서 {tm}에 {k} 되는 {D} 예약해줘”</p></div></div>
<div>${o1h(2,'PIUM GEO가 이렇게 합니다','글보다 먼저, 병원 정보와 홈페이지를 바로잡습니다')}
<div class="o1g o1g4 o1c">
<div><small>먼저 1 · 50만 원</small><strong>로컬 채널 8곳 정비</strong>${o1ul(['8개 지도·포털 대조 통일','휴진일·야간·심평원 정리'])}</div>
<div><small>먼저 2 · 50만 원</small><strong>홈페이지 기술 정비</strong>${o1ul(['16항목 진단·수정안·재점검','서버·속도 정밀 개선은 개발사 영역'])}</div>
<div><small>구축 택1 · 60·80·140만</small><strong>홈페이지·WP 구축</strong>${o1ul(['블로그만 60만 · 홈피만 80만','둘 다 140만 (30편↑ 6개월 80만)'])}</div>
<div><small>월 운영 · 편수 선택</small><strong>블로그·칼럼 운영</strong>${o1ul(['20편: 네이버10·WP10','30편(추천): 15·15 / 40편: 20·20'])}</div></div></div>
<div>${o1h(3,'운영하면 이렇게 받으십니다','첫 발행일부터 6개월 · 월 20편 기준')}
<div class="o1g o1g4 o1c o1n">
<div><em>120편</em><strong>6개월 뒤 남는 공식 글</strong><p>네이버 60 · 워드프레스 60</p></div>
<div><em>주 1회 5분</em><strong>카톡에서 원고 승인</strong><p>의료법 제56조 기준 확인</p></div>
<div><em>4주마다</em><strong>쓴 글 모두 확인, 보고</strong><p>20편 × AI 3곳 × 1회</p></div>
<div><em>90회 진단</em><strong>시작 전 · 12주 · 24주</strong><p>질문 10개 × AI 3곳 × 3회</p></div></div></div>
<div>${o1h(4,'저희가 40여 일 만에 확인한 결과입니다','PIUM GEO 자체 블로그와 홈페이지')}
<div class="o1g o1g3 o1r">
<div><small>네이버 AI 브리핑</small><em>599<i>회 누적 인용</i></em><p>글 11편 · 개설 24일 동안의 공식 집계</p></div>
<div><small>구글 AI 검색 (Gemini 기반)</small><em>27<i>회 출처 노출</i></em><p>홈페이지 9개 페이지 · 첫 글 후 44일 누적</p></div>
<div><small>ChatGPT</small><em>25<i>회 방문 유입</i></em><p>Bing AI 인용 15회 별도 · 최근 30일</p></div></div></div>
<div>${o1h(5,'운영 견적','정비 각 50만 · 블로그 60만 · 홈피 80만 · 둘 다 140만 (1회) · 부가세 없음')}
<div class="o1p"><table><thead><tr><th>상품 · 편수</th><th>월 비용</th><th>3개월</th><th>6개월</th><th>WP 구축비</th></tr></thead><tbody>
<tr><td>STANDARD · 월 20편 <span>네이버 블로그 10 · WP 칼럼 10</span></td><td>200만 원</td><td>600만 원</td><td>1,200만 원</td><td>별도</td></tr>
<tr class="o1b"><td>DELUXE · 월 30편 <span>네이버 블로그 15 · WP 칼럼 15</span><u>추천</u></td><td>300만 원</td><td>900만 원</td><td>1,800만 원</td><td>6개월 면제*</td></tr>
<tr><td>PREMIUM · 월 40편 <span>네이버 블로그 20 · WP 칼럼 20</span></td><td>400만 원</td><td>1,200만 원</td><td>2,400만 원</td><td>6개월 면제*</td></tr></tbody></table>
<div class="o1x"><small>독점 운영</small><p>한 지역에서 같은 진료과는</p><em>단 1곳</em><p>생활권을 정해<br>계약서에 적습니다</p></div></div></div>
<p class="o1s">AI 3곳은 ChatGPT · Gemini · 네이버 AI 브리핑 · 이용률: 오픈서베이(2026년 7월 조사) · 모두의 AI: 2026.12.15 출시, 예약 사례는 오피니언뉴스 보도<br>실측: 네이버 · 구글 서치콘솔 · GA4 집계(2026.12.28), Bing 집계(2026.12.24) · ChatGPT 방문에는 자체 확인이 포함될 수 있습니다<br>인용 · 노출 · 방문 수는 문의 · 내원 수와 다른 지표이며, 자체 채널의 수치로 개별 병원의 결과를 보장하지 않습니다 · * 월 30편↑ 6개월 계약 시 블로그 구축비 면제(블로그만 0원 · 둘 다 80만 원, 중도 해지 조건은 계약서에 따름) · 맞춤형·AI 예약 점검 별도</p>
<footer class="o1f"><div><p>먼저 <b>무료 진단</b>으로 우리 홈페이지를 AI가 읽을 수 있는지 확인해 보십시오</p><strong>상담 문의 <i>010-2230-8825</i></strong><span>PIUM GEO 김순주 · piumgeo.com</span></div>
<figure><img src="@QR1@" alt="홈페이지 무료 진단 QR"><figcaption>홈페이지 무료 진단</figcaption></figure><figure><img src="@QR2@" alt="카카오톡 상담 QR"><figcaption>카카오톡 상담</figcaption></figure></footer>
</section>`;
