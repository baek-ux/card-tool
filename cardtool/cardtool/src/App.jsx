import React, { useRef, useState } from 'react'
import { toPng } from 'html-to-image'

/* ---------- 표준 푸터 (실제 아정당 결과물 기준, 카드사명만 변수) ---------- */
function footerGroups(issuer) {
  const i = issuer || '카드사'
  return [
    { bold: false, lines: [
      '· 계약 체결 전 상품설명서 및 약관 등을 통해 상세 혜택과 이용조건을 반드시 확인하시기 바랍니다.',
      '· 금융소비자는 금융소비자보호법 제19조 제1항에 따라 해당 상품 또는 서비스에 대하여 설명을 받을 권리가 있습니다.',
      '· 신용카드 발급이 부적정한 경우(개인신용평점 낮음 등) 카드발급이 제한될 수 있습니다.',
      '· 카드이용대금과 이에 수반되는 모든 수수료를 지정된 대금결제일에 상환합니다.' ] },
    { bold: true, lines: [
      '· 상환능력에 비해 신용카드 사용액이 과도할 경우, 귀하의 개인신용평점이 하락할 수 있습니다.',
      '· 개인신용평점 하락 시 금융거래와 관련된 불이익이 발생할 수 있습니다.',
      '· 일정기간 원리금을 연체할 경우, 모든 원리금을 변제할 의무가 발생할 수 있습니다.',
      '· 연체이율 : 회원별·이용상품별 약정이율 + 최대 연 3%(법정 최고금리 연 20% 이내)',
      '  단, 연체 발생 시점에 약정이율이 없는 경우 아래와 같이 적용',
      '  – 일시불 거래 연체 시 : 거래 발생 시점의 최소기간(2개월) 유이자 할부금리',
      '  – 무이자 할부 거래 연체 시 : 거래 발생 시점의 동일한 할부 계약기간의 유이자 할부금리',
      '  – 그 외의 경우 : 상사법정이율과 상호금융 가계자금대출금리* 중 높은 금리 적용',
      '  * 한국은행에서 매월 발표하는 가장 최근의 비은행 금융기관 가중평균대출금리(신규대출 기준)' ] },
    { bold: false, lines: [
      `· (주)아정네트웍스는 ${i}(주)의 신용카드 회원 모집업무를 대리·중개합니다.`,
      '· (주)아정네트웍스는 다수의 신용카드사를 대리하거나 중개합니다.',
      `· (주)아정네트웍스는 ${i}(주)의 금융상품에 대한 계약체결권한이 없습니다.`,
      `· (주)아정네트웍스는 금융관계법령에 따라 ${i}(주)와 위탁계약을 체결한 금융상품판매대리·중개업자입니다.` ] },
  ]
}

const previewCss = `
.cardpage{font-family:'Noto Sans KR',sans-serif;color:#1a1a1a;background:#fff;width:980px;padding:46px 56px 56px;font-size:13px;line-height:1.6;box-sizing:border-box}
.cardpage *{box-sizing:border-box}
.ic-card{display:inline-block;width:17px;height:12px;border:1.5px solid #8a94a3;border-radius:2px;margin-right:7px;vertical-align:middle;position:relative}
.ic-q,.ic-i{display:inline-block;width:13px;height:13px;border-radius:50%;border:1px solid #9aa3af;color:#9aa3af;font-size:9px;line-height:12px;text-align:center;vertical-align:middle}
.ic-q{margin-left:5px}.ic-i{margin-right:7px}
.top{display:table;width:100%;table-layout:fixed;margin-bottom:36px}
.imgcol{display:table-cell;width:50%;vertical-align:middle;text-align:center;padding-right:26px}
.cardimg{width:300px;height:189px;margin:0 auto;border-radius:14px;background:#f1f3f6;color:#9aa3af;font-size:12px;display:flex;align-items:center;justify-content:center;text-align:center}
.cardpic{display:block;margin:0 auto;max-width:260px;max-height:300px;border-radius:14px}
.infocol{display:table-cell;width:50%;vertical-align:top}
.chips{margin-bottom:8px}
.chip{display:inline-block;background:#eef1f5;color:#5b6573;font-size:11px;padding:3px 10px;border-radius:10px;margin-right:4px}
h1.card{font-size:24px;font-weight:800;margin:0 0 14px}
.banner{display:table;width:100%;background:#eef4ff;border-radius:12px;padding:14px 18px;margin-bottom:10px}
.banner .btxt{display:table-cell;vertical-align:middle}
.banner .blead{font-size:12px;color:#3b4a66;margin-bottom:2px}
.banner .bbig{font-size:17px;font-weight:800;color:#1d4ed8}
.banner .bbtn{display:table-cell;vertical-align:middle;text-align:right;width:86px;white-space:nowrap}
.banner .evt{display:inline-block;background:#2563eb;color:#fff;font-size:12px;font-weight:700;padding:7px 12px;border-radius:8px}
.gift{background:#f7f9fc;border-radius:12px;padding:14px 16px;margin-bottom:13px}
.gift .h{font-weight:700;font-size:13px;margin-bottom:9px;display:flex;align-items:center;gap:6px}
.gift ul{list-style:none;margin:0;padding:0}
.gift li{font-size:12.5px;color:#2b3340;margin-bottom:6px}
.facts{font-size:12.5px;color:#3a4452;padding:0 2px;margin-bottom:16px}
.facts div{padding:4px 0}.facts b{color:#1a2330;font-weight:700}
.cta{display:block;text-align:center;background:#2563eb;color:#fff;font-weight:700;font-size:14px;padding:14px;border-radius:10px}
h2.sec{font-size:19px;font-weight:800;margin:6px 0 2px}
.secrow{display:table;width:100%;border-top:1px solid #ededed;padding:17px 0}
.seclabel{display:table-cell;width:110px;font-weight:800;font-size:14px;color:#111;vertical-align:top}
.seccontent{display:table-cell;vertical-align:top}
.benhead{display:table;width:100%;margin-bottom:9px}
.bentitle{display:table-cell;font-weight:700;font-size:14px;color:#1a1a1a}
.toggle{display:table-cell;text-align:right;width:64px;color:#aab2bd;font-size:12px;white-space:nowrap}
.seccontent ul{list-style:none;margin:0;padding:0}
.seccontent li{font-size:12.5px;color:#3a4250;padding-left:12px;position:relative;margin-bottom:3px}
.seccontent li:before{content:"–";position:absolute;left:0;color:#9aa3af}
table.dt{width:100%;border-collapse:collapse;margin:12px 0 4px;font-size:12px}
table.dt caption{text-align:left;font-size:11.5px;color:#6b7280;margin-bottom:5px;caption-side:top}
table.dt th{background:#f6f8fa;border:1px solid #e6e9ee;padding:8px;font-weight:700;color:#374151}
table.dt td{border:1px solid #e6e9ee;padding:8px;color:#374151;text-align:center}
table.dt td.l{text-align:left}
.footer{margin-top:30px;background:#f7f8fa;border-radius:12px;padding:22px 24px}
.footer .fg{margin-bottom:12px}
.footer p{font-size:11px;color:#6b7280;line-height:1.55;padding-left:9px;text-indent:-9px;margin:0 0 3px;white-space:pre-wrap}
.footer p.b{color:#1a1a1a;font-weight:800}
.footer .ftail{margin-top:6px}
.footer .ftail div{font-size:11px;color:#6b7280;margin-bottom:2px}
`

const splitLines = (s) => (s || '').split('\n').map(x => x.replace(/\s+$/,'')).filter(x => x.trim())
const parseTable = (s) => splitLines(s).map(r => r.split('|').map(c => c.trim()))

function Preview({ data, previewRef }) {
  const fg = footerGroups(data.issuer)
  return (
    <div ref={previewRef} className="cardpage">
      <style>{previewCss}</style>
      <div className="top">
        <div className="imgcol">
          {data.cardImage ? <img className="cardpic" src={data.cardImage} alt="card" /> : <div className="cardimg">카드 이미지<br />(업로드)</div>}
        </div>
        <div className="infocol">
          <div className="chips">{(data.chips || []).map((t, i) => <span className="chip" key={i}>{t}</span>)}</div>
          <h1 className="card">{data.cardName}</h1>
          {data.showEvent && data.eventText ? (
            <div className="banner">
              <div className="btxt"><div className="blead">{data.cardName}</div><div className="bbig">{data.eventText}</div></div>
              <div className="bbtn"><span className="evt">이벤트 보기</span></div>
            </div>
          ) : null}
          <div className="gift">
            <div className="h">
              <svg width="16" height="16" viewBox="0 0 24 24"><rect x="3" y="10" width="18" height="11" rx="1.5" fill="#ef5b6b"/><rect x="2" y="7" width="20" height="4" rx="1" fill="#f47280"/><rect x="10.6" y="7" width="2.8" height="14" fill="#ffd1d6"/><path d="M12 7C12 7 9 1.5 6.5 3.2 4.6 4.6 8 7 12 7Z" fill="#f47280"/><path d="M12 7C12 7 15 1.5 17.5 3.2 19.4 4.6 16 7 12 7Z" fill="#f47280"/></svg>
              혜택 요약
            </div>
            <ul>{(data.summary || []).filter(Boolean).slice(0, 3).map((b, i) => <li key={i}>{b}</li>)}</ul>
          </div>
          <div className="facts">
            <div><span className="ic-card"></span>국내전용 {data.feeDomestic} / {data.overseasLabel} {data.feeOverseas}<span className="ic-q">?</span></div>
            <div><span className="ic-i">i</span>{data.prevSpend} &nbsp;·&nbsp; {data.brands}</div>
          </div>
          <a className="cta">{data.cta}</a>
        </div>
      </div>

      <h2 className="sec">주요혜택</h2>
      {(data.benefits || []).map((ben, bi) => (
        <div className="secrow" key={bi}>
          <div className="seclabel">{ben.category}</div>
          <div className="seccontent">
            <div className="benhead"><div className="bentitle">{ben.title}</div><div className="toggle">접기 ∧</div></div>
            <ul>{splitLines(ben.bullets).map((li, i) => <li key={i}>{li}</li>)}</ul>
            {(ben.tables || []).map((tb, ti) => {
              const rows = parseTable(tb.rows); const head = rows[0] || []; const body = rows.slice(1)
              return (
                <table className="dt" key={ti}>
                  {tb.caption ? <caption>{tb.caption}</caption> : null}
                  <tbody>
                    <tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr>
                    {body.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci} className={ci === 0 && r.length > 1 ? 'l' : ''}>{c}</td>)}</tr>)}
                  </tbody>
                </table>
              )
            })}
          </div>
        </div>
      ))}

      <div className="secrow">
        <div className="seclabel">유의사항</div>
        <div className="seccontent">
          <div className="benhead"><div className="bentitle">{data.cautionsTitle || '꼭 확인하세요!'}</div><div className="toggle">접기 ∧</div></div>
          {(data.cautions || []).map((c, ci) => (
            <div key={ci}>
              <div style={{ fontWeight: 700, fontSize: '12.5px', color: '#2b3340', margin: '11px 0 3px' }}>{c.heading}</div>
              <ul>{splitLines(c.lines).map((li, i) => <li key={i}>{li}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer">
        {fg.map((g, gi) => (
          <div className="fg" key={gi}>{g.lines.map((ln, li) => <p key={li} className={g.bold ? 'b' : ''}>{ln}</p>)}</div>
        ))}
        <div className="ftail"><div>여신금융협회 심의필 {data.reviewNo}</div></div>
      </div>
    </div>
  )
}

/* ---------- 초기 예시 (검증 완료: KB NEED Edu카드) ---------- */
const initial = {
  cardName: 'KB NEED Edu카드',
  issuer: 'KB국민카드',
  chips: ['KB국민카드', '신용카드'],
  cardImage: '',
  showEvent: false,
  eventText: '',
  summary: ['교육 관련 업종 5% 할인 (KB Pay 결제 시 5% 추가 할인)', '병원, 약국 5% 할인', '커피 5% 할인'],
  feeDomestic: '25,000원',
  overseasLabel: '국내외겸용',
  feeOverseas: '26,000원',
  prevSpend: '전월실적 40만원 이상',
  brands: 'VISA',
  cta: '카드 자세히 보기',
  reviewNo: '제0000-C1h-00000호(0000.00.00~0000.00.00)',
  cautionsTitle: '꼭 확인하세요!',
  benefits: [
    { category: '교육', title: '교육 관련 업종 5% 할인 (KB Pay 결제 시 5% 추가 할인)',
      bullets: '교육 관련 업종 : 기술/사무/가정계학원, 예체능계학원, 문리계학원, 외국어학원, 기타학원, 학습지(일부 PG업체를 통한 결제 시 할인 미제공)\nKB Pay 결제 시 추가 할인은 교육 관련 업종에서 이용 시 제공',
      tables: [{ caption: '교육 관련 업종 5% 할인 (KB Pay 결제 시 5% 추가 할인)', rows: '대상 업종 / 결제방법 | 할인율 | 전월실적 | 월 할인한도\n교육 관련 업종* | 5% | 40만원 이상 | 1만원\n교육 관련 업종* | 5% | 80만원 이상 | 2만원\n교육 관련 업종* | 5% | 160만원 이상 | 3만원\nKB Pay 결제 시 추가 할인 | 5% | 80만원 이상 | 3천원' }] },
    { category: '건강·의료', title: '병원, 약국 5% 할인',
      bullets: '할인 대상 업종은 당사 업종분류기준에 따름\n실적유예 미적용',
      tables: [{ caption: '병원, 약국 5% 할인', rows: '대상 업종 | 할인율 | 전월실적 | 월 할인한도\n병원, 약국 | 5% | 80만원 이상 | 5천원' }] },
    { category: '카페', title: '커피 5% 할인',
      bullets: '할인 대상 업종은 당사 업종분류기준에 따름\n실적유예 미적용',
      tables: [{ caption: '커피 5% 할인', rows: '대상 업종 | 할인율 | 전월실적 | 월 할인한도\n커피 | 5% | 80만원 이상 | 5천원' }] },
  ],
  cautions: [
    { heading: '연회비 안내', lines: '일반(실물카드) : 국내전용(Local) 2만5천원(기본 7천원 + 제휴 1만8천원) / 국내외겸용(Visa) 2만6천원(기본 7천원 + 제휴 1만9천원)\n연회비는 카드 발급 시점을 기준으로 1년 단위로 청구되며, 카드별로 청구됩니다.' },
    { heading: '할인 서비스 제외 대상', lines: '무이자할부 이용금액, 취소금액, 상품권 및 선불카드(선불전자지급수단 포함) 구입/충전금액' },
  ],
}

const ISSUERS = ['삼성카드', '하나카드', '우리카드', '신한카드', '현대카드', 'KB국민카드', '롯데카드', 'BC카드', '직접입력']

export default function App() {
  const [d, setD] = useState(initial)
  const [busy, setBusy] = useState(false)
  const previewRef = useRef(null)
  const set = (patch) => setD(p => ({ ...p, ...patch }))

  const onIssuer = (v) => { if (v === '직접입력') set({ issuer: '' }); else set({ issuer: v, chips: [v, '신용카드'] }) }
  const onImage = (e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => set({ cardImage: r.result }); r.readAsDataURL(f) }

  const setBen = (i, patch) => set({ benefits: d.benefits.map((b, j) => j === i ? { ...b, ...patch } : b) })
  const addBen = () => set({ benefits: [...d.benefits, { category: '', title: '', bullets: '', tables: [] }] })
  const delBen = (i) => set({ benefits: d.benefits.filter((_, j) => j !== i) })
  const addTable = (i) => setBen(i, { tables: [...(d.benefits[i].tables || []), { caption: '', rows: '' }] })
  const setTable = (i, ti, patch) => setBen(i, { tables: d.benefits[i].tables.map((t, j) => j === ti ? { ...t, ...patch } : t) })
  const delTable = (i, ti) => setBen(i, { tables: d.benefits[i].tables.filter((_, j) => j !== ti) })

  const setCau = (i, patch) => set({ cautions: d.cautions.map((c, j) => j === i ? { ...c, ...patch } : c) })
  const addCau = () => set({ cautions: [...d.cautions, { heading: '', lines: '' }] })
  const delCau = (i) => set({ cautions: d.cautions.filter((_, j) => j !== i) })

  const download = async () => {
    if (!previewRef.current) return
    setBusy(true)
    try {
      await document.fonts.ready
      const node = previewRef.current
      const png = await toPng(node, { pixelRatio: 2, backgroundColor: '#ffffff', width: node.offsetWidth, height: node.offsetHeight })
      const a = document.createElement('a'); a.download = `${d.cardName || 'card'}_가안.png`; a.href = png; a.click()
    } catch (e) { alert('PNG 생성 실패: ' + e.message) }
    setBusy(false)
  }

  const L = { display: 'block', fontSize: 12, fontWeight: 700, color: '#374151', margin: '10px 0 4px' }
  const I = { width: '100%', padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 6, fontSize: 13, boxSizing: 'border-box', fontFamily: 'inherit' }
  const card = { border: '1px solid #e5e7eb', borderRadius: 8, padding: 12, marginBottom: 12, background: '#fff' }
  const smBtn = { fontSize: 12, padding: '4px 8px', border: '1px solid #d1d5db', borderRadius: 6, background: '#fff', cursor: 'pointer' }

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: "'Noto Sans KR',sans-serif", background: '#f3f4f6' }}>
      <div style={{ width: 460, flexShrink: 0, overflowY: 'auto', padding: 20, borderRight: '1px solid #e5e7eb', background: '#fafafa' }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 4px' }}>카드 심의파일(가안) 생성기</h2>
        <p style={{ fontSize: 12, color: '#6b7280', margin: '0 0 14px' }}>원본 데이터 입력 + 카드 이미지 + 이벤트 → PNG. 푸터 법적문구는 카드사명으로 자동 생성.</p>

        <label style={L}>카드명</label>
        <input style={I} value={d.cardName} onChange={e => set({ cardName: e.target.value })} />

        <label style={L}>카드사</label>
        <select style={I} value={ISSUERS.includes(d.issuer) ? d.issuer : '직접입력'} onChange={e => onIssuer(e.target.value)}>{ISSUERS.map(x => <option key={x}>{x}</option>)}</select>
        {!ISSUERS.includes(d.issuer) && <input style={{ ...I, marginTop: 6 }} placeholder="카드사명 직접 입력" value={d.issuer} onChange={e => set({ issuer: e.target.value, chips: [e.target.value, '신용카드'] })} />}

        <label style={L}>카드 이미지</label>
        <input type="file" accept="image/*" onChange={onImage} style={{ fontSize: 12 }} />

        <div style={{ ...card, marginTop: 10, background: '#f0f6ff', borderColor: '#cfe0ff' }}>
          <label style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="checkbox" checked={d.showEvent} onChange={e => set({ showEvent: e.target.checked })} /> 이벤트(배너) 표시
          </label>
          {d.showEvent && <input style={{ ...I, marginTop: 8 }} placeholder="이벤트 문구 (예: 최대 69만원 캐시백)" value={d.eventText} onChange={e => set({ eventText: e.target.value })} />}
        </div>

        <label style={L}>혜택 요약 (최대 3개)</label>
        {[0, 1, 2].map(i => <input key={i} style={{ ...I, marginBottom: 6 }} placeholder={`요약 ${i + 1}`} value={d.summary[i] || ''} onChange={e => { const s = [...d.summary]; s[i] = e.target.value; set({ summary: s }) }} />)}

        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1 }}><label style={L}>연회비 국내전용</label><input style={I} value={d.feeDomestic} onChange={e => set({ feeDomestic: e.target.value })} /></div>
          <div style={{ flex: 1 }}>
            <label style={L}>겸용 라벨 / 연회비</label>
            <div style={{ display: 'flex', gap: 4 }}>
              <select style={{ ...I, flex: '0 0 96px' }} value={d.overseasLabel} onChange={e => set({ overseasLabel: e.target.value })}><option>해외겸용</option><option>국내외겸용</option></select>
              <input style={I} value={d.feeOverseas} onChange={e => set({ feeOverseas: e.target.value })} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 2 }}><label style={L}>전월실적</label><input style={I} value={d.prevSpend} onChange={e => set({ prevSpend: e.target.value })} /></div>
          <div style={{ flex: 1 }}><label style={L}>브랜드</label><input style={I} value={d.brands} onChange={e => set({ brands: e.target.value })} /></div>
        </div>

        <label style={L}>CTA 버튼 문구</label>
        <input style={I} value={d.cta} onChange={e => set({ cta: e.target.value })} />
        <label style={L}>심의필 (가안 = 숫자 0, 아정당 코드 C1h)</label>
        <input style={I} value={d.reviewNo} onChange={e => set({ reviewNo: e.target.value })} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '18px 0 6px' }}><span style={{ fontSize: 14, fontWeight: 800 }}>주요혜택</span><button style={smBtn} onClick={addBen}>+ 혜택 추가</button></div>
        {d.benefits.map((b, i) => (
          <div style={card} key={i}>
            <div style={{ display: 'flex', gap: 6 }}><input style={{ ...I, flex: 1 }} placeholder="카테고리(좌측 라벨)" value={b.category} onChange={e => setBen(i, { category: e.target.value })} /><button style={smBtn} onClick={() => delBen(i)}>삭제</button></div>
            <input style={{ ...I, marginTop: 6 }} placeholder="혜택 제목" value={b.title} onChange={e => setBen(i, { title: e.target.value })} />
            <textarea style={{ ...I, marginTop: 6, minHeight: 64 }} placeholder="불릿 (한 줄에 하나씩 / 원문 그대로)" value={b.bullets} onChange={e => setBen(i, { bullets: e.target.value })} />
            {(b.tables || []).map((t, ti) => (
              <div key={ti} style={{ marginTop: 6, paddingLeft: 8, borderLeft: '2px solid #e5e7eb' }}>
                <input style={I} placeholder="표 제목(선택)" value={t.caption} onChange={e => setTable(i, ti, { caption: e.target.value })} />
                <textarea style={{ ...I, marginTop: 4, minHeight: 56 }} placeholder="표 (한 줄=한 행, 셀은 | 로 구분 / 첫 줄=헤더)" value={t.rows} onChange={e => setTable(i, ti, { rows: e.target.value })} />
                <button style={{ ...smBtn, marginTop: 4 }} onClick={() => delTable(i, ti)}>표 삭제</button>
              </div>
            ))}
            <button style={{ ...smBtn, marginTop: 6 }} onClick={() => addTable(i)}>+ 표 추가</button>
          </div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '18px 0 6px' }}><span style={{ fontSize: 14, fontWeight: 800 }}>유의사항</span><button style={smBtn} onClick={addCau}>+ 항목 추가</button></div>
        {d.cautions.map((c, i) => (
          <div style={card} key={i}>
            <div style={{ display: 'flex', gap: 6 }}><input style={{ ...I, flex: 1 }} placeholder="소제목" value={c.heading} onChange={e => setCau(i, { heading: e.target.value })} /><button style={smBtn} onClick={() => delCau(i)}>삭제</button></div>
            <textarea style={{ ...I, marginTop: 6, minHeight: 64 }} placeholder="내용 (한 줄에 하나씩 / 목록·각주 원문 그대로)" value={c.lines} onChange={e => setCau(i, { lines: e.target.value })} />
          </div>
        ))}

        <button onClick={download} disabled={busy} style={{ width: '100%', marginTop: 18, padding: 14, background: busy ? '#9ca3af' : '#2563eb', color: '#fff', border: 0, borderRadius: 8, fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>{busy ? '생성 중…' : 'PNG 다운로드'}</button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 24, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
        <div style={{ boxShadow: '0 2px 16px rgba(0,0,0,.12)' }}><Preview data={d} previewRef={previewRef} /></div>
      </div>
    </div>
  )
}
