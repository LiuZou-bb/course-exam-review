// 独立视图：🎯 必得 50+ 模式（路由 #/pass50，按投入产出比从高到低一页通关）
(function () {
  const openSections = new Set();
  const fillDrafts = {};
  const fillResults = {};
  const p50CbrtPicked = {};

  const MODULES = [
    { key: "m1", label: "① 判断 10 红线", score: 9, range: "8–10 / 10分", time: "10分钟" },
    { key: "m2", label: "② 填空 4 原话", score: 14, range: "12–16 / 16分", time: "15分钟" },
    { key: "m3", label: "③ 大题 1+4 套路", score: 16, range: "15–18 / 20分", time: "35分钟" },
    { key: "m4", label: "④ 大题 2+3 捡分", score: 10, range: "8–14 / 24分", time: "15分钟" },
    { key: "m5", label: "⑤ 选择+混频闭环", score: 26, range: "26–28 / 30分", time: "主力保底" },
  ];

  function getAllJudges(djf) {
    return (djf && djf.judgeQuestions) || [];
  }

  function getAllFills(djf) {
    const drills = (djf && djf.fillDrills) || [];
    const list = [];
    drills.forEach((g) => {
      (g.items || []).forEach((it) => list.push(Object.assign({ _group: g }, it)));
    });
    return list;
  }

  function calcLockedScore(st, repJudges, repFills, allQs) {
    const checks = st.pass50Checks || {};
    const jDoneRight = repJudges.filter((q) => st.judgeProgress[q.id] && st.judgeProgress[q.id].isCorrect).length;
    const fDonePass = repFills.filter((it) => st.fillProgress[it.id] && st.fillProgress[it.id].passed).length;
    const qDoneRight = allQs.filter((q) => st.quizProgress[q.id] && st.quizProgress[q.id].isCorrect).length;

    let total = 0;
    MODULES.forEach((m) => {
      if (checks[m.key]) {
        total += m.score;
      } else if (m.key === "m1" && repJudges.length) {
        total += Math.round((jDoneRight / repJudges.length) * m.score);
      } else if (m.key === "m2" && repFills.length) {
        total += Math.round((fDonePass / repFills.length) * m.score);
      } else if (m.key === "m5" && allQs.length) {
        total += Math.round((qDoneRight / allQs.length) * m.score);
      }
    });
    return { total: Math.min(75, total), jDoneRight, fDonePass, qDoneRight };
  }

  function renderMod1Judge(djf, repJudges, st, isDone) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    const topics = (djf && djf.judgeTopics) || [];
    const isOpen = openSections.has("judge");
    const doneCnt = repJudges.filter((q) => st.judgeProgress[q.id]).length;
    const okCnt = repJudges.filter((q) => st.judgeProgress[q.id] && st.judgeProgress[q.id].isCorrect).length;

    return `
      <section id="p50-mod-judge" class="p50-mod-card ${isDone ? "is-done" : ""}">
        <div class="card-head">
          <div class="chip-list">
            <span class="badge badge-origin">模块 1 · 非选择最简单</span>
            <span class="badge badge-ok">10 分钟稳拿 8–10 / 10 分</span>
            <span class="badge badge-cyan">零计算纯概念</span>
          </div>
          <label class="check-item" style="padding:0;font-weight:700;">
            <input type="checkbox" data-p50-ck="m1" ${isDone ? "checked" : ""} /><span>已背会打卡 (+9分)</span>
          </label>
        </div>
        <h2 class="card-title" style="margin-bottom:6px;">⚖️ 10 条判断死红线（J1–J10，一眼通背）</h2>
        <ol class="p50-mini-list">
          ${topics.map((t) => `<li><strong>${escHtml(t.id)}（${escHtml(t.chapter)}）</strong>：${fmtRich(t.redline)}</li>`).join("")}
        </ol>
        <details class="fold-box cluster-fold" data-p50="judge" ${isOpen ? "open" : ""}>
          <summary>
            <span>📂 原地自测：全部 ${repJudges.length} 道必考判断题（J1–J10 全覆盖 · 已答 ${doneCnt}/${repJudges.length} · 对 ${okCnt}）</span>
            <span class="badge">${isOpen ? "点击收起 ▲" : "原地展开自测 ▼"}</span>
          </summary>
          <div class="cluster-fold-body">
            ${repJudges.map((q) => {
              const prog = st.judgeProgress[q.id];
              return `
                <div class="card" style="padding:11px 13px;">
                  <div class="card-head" style="margin-bottom:4px;">
                    <div class="chip-list">
                      <span class="badge badge-rf mono">${escHtml(q.topicId)} · ${escHtml(q.id)}</span>
                      <span class="badge">${escHtml(q.basis)}</span>
                    </div>
                    ${prog ? `<span class="badge ${prog.isCorrect ? "badge-ok" : "badge-danger"}">${prog.isCorrect ? "✓ 正确" : "✕ 错误"}</span>` : ""}
                  </div>
                  <div style="font-size:14px;font-weight:500;margin-bottom:6px;">${fmtRich(q.statement)}</div>
                  <div class="chip-list">
                    ${["对", "错"].map((ans) => {
                      let cls = "";
                      if (prog) {
                        if (q.answer === ans) cls = "btn-ok";
                        else if (prog.selected === ans) cls = "btn-danger";
                      }
                      return `<button type="button" class="btn btn-sm ${cls}" data-p50-jq="${escHtml(q.id)}" data-p50-ja="${ans}">${ans === "对" ? "✓ 对" : "✕ 错"}</button>`;
                    }).join("")}
                  </div>
                  ${prog ? `<div class="analysis-box" style="margin-top:6px;"><strong>标准答案：${escHtml(q.answer)}</strong> · ${fmtRich(q.explanation)}</div>` : ""}
                </div>
              `;
            }).join("")}
            <div style="display:flex;justify-content:flex-end;margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-hairline);">
              <button type="button" class="btn btn-sm" data-p50-collapse="judge">▲ 收起本组</button>
            </div>
          </div>
        </details>
      </section>
    `;
  }

  function renderMod2Fill(repFills, st, isDone) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    const isOpen = openSections.has("fill");
    const okCnt = repFills.filter((it) => st.fillProgress[it.id] && st.fillProgress[it.id].passed).length;

    return `
      <section id="p50-mod-fill" class="p50-mod-card ${isDone ? "is-done" : ""}">
        <div class="card-head">
          <div class="chip-list">
            <span class="badge badge-origin">模块 2 · 非选择第二简单</span>
            <span class="badge badge-ok">15 分钟稳拿 12–16 / 16 分</span>
            <span class="badge badge-danger">严防错别字：震幅 / 线形 / 低通</span>
          </div>
          <label class="check-item" style="padding:0;font-weight:700;">
            <input type="checkbox" data-p50-ck="m2" ${isDone ? "checked" : ""} /><span>已默熟打卡 (+14分)</span>
          </label>
        </div>
        <h2 class="card-title" style="margin-bottom:6px;">✍️ 4 块填空标准原话 + 1 个心算模板（F1–F4）</h2>
        <ol class="p50-mini-list">
          <li><strong>F1 调角定义</strong>：载波<strong>振幅</strong>不变，<strong>瞬时频率</strong>（FM）或<strong>瞬时相位</strong>（PM）随调制信号作<strong>线性</strong>变化。（<span class="text-danger">严禁写“震幅”“线形”</span>）</li>
          <li><strong>F2 功放四参数（与判断 J7 重叠，背一遍拿双份分！）</strong>：$R_p\\uparrow,\\; U_{bm}\\uparrow,\\; V_{BB}(\\text{代数值})\\uparrow \\Rightarrow$ 欠压 $\\to$ 临界 $\\to$ <strong>过压</strong>；$V_{CC}\\uparrow$ 方向相反（过压 $\\to$ <strong>欠压</strong>）。</li>
          <li><strong>F3 变频电路</strong>：功能是将已调波<strong>载频</strong>变为固定<strong>中频</strong>（调制规律不变）；组成 = <strong>混频器</strong> + <strong>本地振荡器</strong>；输出滤波必为<strong>带通滤波器</strong>（<span class="text-danger">严禁写“低通”</span>）。</li>
          <li><strong>F4 调频波 4 参数一眼口算</strong>：$u=U_m\\cos(\\omega_c t + m_f\\sin\\Omega t) \\Rightarrow f_c=\\frac{\\omega_c}{2\\pi},\\; F=\\frac{\\Omega}{2\\pi},\\; m_f$ 直接读系数，$\\Delta f_m = m_f F$。</li>
        </ol>
        <details class="fold-box cluster-fold" data-p50="fill" ${isOpen ? "open" : ""}>
          <summary>
            <span>📂 原地默写：全部 4 组 ${repFills.length} 小题填空自测（含错别字红警 · 已全对 ${okCnt}/${repFills.length}）</span>
            <span class="badge">${isOpen ? "点击收起 ▲" : "原地展开默写 ▼"}</span>
          </summary>
          <div class="cluster-fold-body">
            ${repFills.map((it) => {
              const draft = fillDrafts[it.id] || (st.fillProgress[it.id] && st.fillProgress[it.id].values) || {};
              const resMap = fillResults[it.id] || null;
              return `
                <div class="card" style="padding:11px 13px;">
                  <div style="font-weight:600;margin-bottom:6px;font-size:14px;">
                    <span class="badge badge-cyan mono">${escHtml(it._group.id)} · ${escHtml(it.id)}</span> ${fmtRich(it.prompt)}
                  </div>
                  <div class="fill-row">
                    ${(it.blanks || []).map((b) => {
                      const val = draft[b.key] || "";
                      const g = resMap ? resMap[b.key] : null;
                      const cls = g ? (g.status === "ok" ? "is-ok" : g.status === "typo" ? "is-typo" : "is-miss") : "";
                      return `<label class="fill-item"><span class="badge">${escHtml(b.label)}</span>
                        <input type="text" class="fill-input ${cls}" data-p50-fi="${escHtml(it.id)}" data-p50-bk="${escHtml(b.key)}" value="${escHtml(val)}" placeholder="填规范术语…" autocomplete="off" />
                      </label>`;
                    }).join("")}
                    <button type="button" class="btn btn-sm btn-primary" data-p50-fchk="${escHtml(it.id)}">核对本题</button>
                  </div>
                  ${resMap ? `<div style="margin-top:6px;">
                    ${(it.blanks || []).map((b) => {
                      const g = resMap[b.key];
                      if (!g) return "";
                      if (g.status === "typo") return `<div class="typo-alert">🚨 ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                      return `<div class="${g.status === "ok" ? "text-ok" : "text-amber"}" style="font-size:13px;">${g.status === "ok" ? "✓" : "△"} ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                    }).join("")}
                    ${it.explanation ? `<div class="analysis-box" style="margin-top:6px;">${fmtRich(it.explanation)}</div>` : ""}
                  </div>` : ""}
                </div>
              `;
            }).join("")}
            <div style="display:flex;justify-content:flex-end;margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-hairline);">
              <button type="button" class="btn btn-sm" data-p50-collapse="fill">▲ 收起本组</button>
            </div>
          </div>
        </details>
      </section>
    `;
  }

  function renderExampleListFold(examples, key, summaryTitle, extraTopHtml) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    const list = (examples || []).filter(Boolean);
    if (!list.length) return "";
    const isOpen = openSections.has(key);
    return `
      <details class="fold-box cluster-fold" data-p50="${key}" ${isOpen ? "open" : ""}>
        <summary>
          <span>📂 ${escHtml(summaryTitle)}（共 ${list.length} 题）</span>
          <span class="badge">${isOpen ? "点击收起 ▲" : "原地展开例题与答案 ▼"}</span>
        </summary>
        <div class="cluster-fold-body">
          ${extraTopHtml || ""}
          ${list.map((ex, i) => {
            const pickedKey = p50CbrtPicked[ex.id] || "";
            const badgeText = ex.originBadge || ex.tag || (ex.isTextbookOriginal ? "教材原题" : "同考法例题");
            return `
              <div class="card" style="padding:12px 14px;">
                <div class="chip-list" style="margin-bottom:6px;">
                  <span class="badge badge-rf mono">例 ${i + 1} · ${escHtml(ex.id)}</span>
                  <span class="badge ${ex.isTextbookOriginal ? "badge-origin" : "badge-variant"}">${escHtml(badgeText)}</span>
                </div>
                <div class="kc-block kc-def" style="margin-top:0;"><strong>【题目】</strong>${fmtRich(ex.problem)}</div>
                ${Array.isArray(ex.cbrtOptions) && ex.cbrtOptions.length ? `
                  <div class="banner-info" style="margin:8px 0;padding:8px 10px;">
                    <strong style="font-size:12.5px;">🧮 模拟考场立方根参考选项（先手算 $3\\pi r_d/R$，点击自检）：</strong>
                    <div class="cbrt-grid" style="margin-top:6px;">
                      ${ex.cbrtOptions.map((opt) => {
                        let cls = "";
                        if (pickedKey) {
                          if (opt.isCorrect) cls = "correct";
                          else if (pickedKey === opt.key) cls = "wrong";
                        }
                        return `<button type="button" class="cbrt-btn ${cls}" data-p50-cbrt-ex="${escHtml(ex.id)}" data-p50-cbrt-key="${escHtml(opt.key)}">
                          <span class="badge badge-rf mono">${escHtml(opt.key)}</span>
                          <span class="mono">$\\sqrt[3]{${escHtml(opt.radicand)}} \\approx ${opt.thetaRad}\\text{ rad}\\;(${opt.thetaDeg}^\\circ),\\; \\cos\\theta \\approx ${opt.cosTheta}$</span>
                        </button>`;
                      }).join("")}
                    </div>
                  </div>
                ` : ""}
                <ol class="p50-mini-list" style="margin-top:8px;">
                  ${(ex.steps || []).map((s) => `<li><strong>思路：</strong>${fmtRich(s.hint)}<div class="formula-box" style="margin:4px 0;">${fmtRich(s.derivation)}</div></li>`).join("")}
                </ol>
                <div class="analysis-box"><strong>🏁 标准答案：</strong>${fmtRich(ex.finalAnswer)}</div>
              </div>
            `;
          }).join("")}
          <div style="display:flex;justify-content:flex-end;margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-hairline);">
            <button type="button" class="btn btn-sm" data-p50-collapse="${key}">▲ 收起本组</button>
          </div>
        </div>
      </details>
    `;
  }

  function renderMod3BigEasy(bpTopics, isDone) {
    const { fmtRich } = window.HF_APP.utils;
    const bp2 = bpTopics.find((t) => t.id === "bp-ch2");
    const bp7 = bpTopics.find((t) => t.id === "bp-ch7");
    const circ = window.HF_APP.svgCircuits || {};

    return `
      <section class="p50-mod-card ${isDone ? "is-done" : ""}">
        <div class="card-head">
          <div class="chip-list">
            <span class="badge badge-origin">模块 3 · 大题里最简单 2 道</span>
            <span class="badge badge-ok">35 分钟稳拿 15–18 / 20 分</span>
            <span class="badge badge-cyan">套公式 + 纯背诵</span>
          </div>
          <label class="check-item" style="padding:0;font-weight:700;">
            <input type="checkbox" data-p50-ck="m3" ${isDone ? "checked" : ""} /><span>已吃透打卡 (+16分)</span>
          </label>
        </div>
        <h2 class="card-title" style="margin-bottom:8px;">📘 大题 1（LC 谐振 4 行套公式）+ 大题 4（比例鉴频 4 块纯背诵）</h2>

        <div class="grid-2">
          <div class="card" style="margin:0;background:var(--bg-elevated);padding:12px 13px;">
            <div class="chip-list" style="margin-bottom:6px;">
              <span class="badge badge-rf">大题 1 · 第 2 章 (10分)</span>
              <span class="badge badge-cyan">🔁 同考法换数+画图</span>
              <span class="badge badge-danger">非理想电感绝不漏 $R_0$</span>
            </div>
            <div class="banner-info" style="font-size:12.5px;padding:7px 10px;margin-bottom:8px;">
              <strong>🎯 录音建议掌握程度（18:01–20:17）：建议全拿 8–10/10 分。</strong>老师原话“肯定给你画个图，问题不是很大；没给理想电感说明有内阻，要会算 $R_0$ 再并 $R_L$ 得 $R_p$”。看懂下图串并等效 + 4 步公式即可稳吃满分。
            </div>
            ${circ.lcParallelDiagramHtml ? circ.lcParallelDiagramHtml() : ""}
            <ol class="p50-mini-list" style="margin-bottom:4px;">
              ${((bp2 && bp2.fixedRoutine && bp2.fixedRoutine.steps) || []).map((s) => `<li>${fmtRich(s)}</li>`).join("")}
            </ol>
            ${renderExampleListFold(bp2 && bp2.examples, "bp2", "大题 1 例题与训练：原题 + 内阻r变式 + 反求L + 含Rs三阻并联")}
          </div>

          <div class="card" style="margin:0;background:var(--bg-elevated);padding:12px 13px;">
            <div class="chip-list" style="margin-bottom:6px;">
              <span class="badge badge-rf">大题 4 · 第 7 章 (10分)</span>
              <span class="badge badge-ok">📋 正文/PPT 拆解·无原题</span>
            </div>
            <div class="banner-info" style="font-size:12.5px;padding:7px 10px;margin-bottom:8px;">
              <strong>🎯 录音建议掌握程度（41:50–47:19）：建议背熟拿 8–10/10 分。</strong>老师明确降难“不考画矢量图、不考繁琐推导，把问题拆开考查”。主背下面 4 条录音点名必考得分点，图 7.6.11 三处改动只用来帮你记式子。
            </div>
            ${circ.ratioDiscriminatorDiagramHtml ? circ.ratioDiscriminatorDiagramHtml() : ""}
            <div class="muted" style="font-size:12px;padding:6px 9px;border-radius:7px;background:var(--bg-subtle);border:1px dashed var(--border-hairline);margin-bottom:8px;">
              💡 <strong>看图秒记式子（仅助理解，不必死背文字）</strong>：$D_2$ 反接 $\\Rightarrow U_{DC}=U_{C3}+U_{C4}$ 相加；并大电容 $C_0 \\Rightarrow U_{DC}$ 稳住实现自动限幅；从 $d,e$ 取出 $\\Rightarrow u_o=U_{C4}-U_{DC}/2$。
            </div>
            <ol class="p50-mini-list" style="margin-bottom:6px;">
              <li><strong>① 两大特点（录音 42:35）</strong>：抑制<strong>寄生调幅</strong> + <strong>自动限幅</strong>。</li>
              <li><strong>② 核心电压式（录音 43:00 &amp; 46:36 点名 2 遍，必背！）</strong>：输入 $\\dot{U}_{D1}=\\dot{U}_1+\\frac{\\dot{U}_{ab}}{2}$，$\\dot{U}_{D2}=-\\dot{U}_1+\\frac{\\dot{U}_{ab}}{2}$；检波 $U_{C3}=K_d|\\dot{U}_{D1}|$，$U_{C4}=K_d|\\dot{U}_{D2}|$，$U_{DC}=U_{C3}+U_{C4}$；输出 $u_o=U_{C4}-\\frac{U_{DC}}{2}=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)=\\frac{1}{2}U_{DC}\\left(\\frac{2}{1+|\\dot{U}_{D1}|/|\\dot{U}_{D2}|}-1\\right)$。</li>
              <li><strong>③ 频偏三态与 S 曲线（口诀：$D_1$ 随频减、$D_2$ 随频增，比例跟 $D_2$ 走）</strong>：$f=f_c \\Rightarrow u_o=0$；$f&gt;f_c \\Rightarrow |\\dot{U}_{D1}|\\downarrow, |\\dot{U}_{D2}|\\uparrow, u_o&gt;0$；$f&lt;f_c \\Rightarrow |\\dot{U}_{D1}|\\uparrow, |\\dot{U}_{D2}|\\downarrow, u_o&lt;0$（一、三象限正 S 形，与相位鉴频<strong>反相且半幅</strong>，严防教材 P277 笔误！）。</li>
              <li><strong>④ 四级信号变换链路（录音念 2 遍 · 口诀：先变相 → 再变幅 → 包络检出来）</strong>：$\\text{FM} \\to \\text{PM-FM}\\;(u_{ab}\\text{ 处}) \\to \\text{AM-FM}\\;(\\text{叠加}) \\to \\text{原调制信号 } u_\\Omega(t)$。</li>
            </ol>
            ${renderExampleListFold(bp7 && bp7.examples, "bp7", "大题 4 演练：4 必考得分点全套模板 + 定量限幅证明 + 看图节点快答")}
          </div>
        </div>
      </section>
    `;
  }

  function renderMod4BigPartial(bpTopics, isDone) {
    const bp4 = (bpTopics || []).find((t) => t.id === "bp-ch4");
    const bp6 = (bpTopics || []).find((t) => t.id === "bp-ch6");
    const circ = window.HF_APP.svgCircuits || {};
    const ch4MiniTable = `
      <div class="card" style="padding:8px 10px;margin-bottom:8px;background:var(--bg-surface);">
        <div style="font-size:12px;font-weight:700;margin-bottom:4px;">📊 模拟考场摘录《余弦脉冲分解系数表》（节选，供下面两题直接查表）</div>
        <div class="table-wrap">
          <table class="data-table" style="font-size:12px;">
            <thead><tr><th>导通角 $\\theta_c$</th><th>$\\cos\\theta_c$</th><th>$\\alpha_0$</th><th>$\\alpha_1$</th><th>$g_1=\\alpha_1/\\alpha_0$</th></tr></thead>
            <tbody>
              <tr><td>$70^\\circ$</td><td>0.342</td><td>0.253</td><td>0.436</td><td>1.73</td></tr>
              <tr><td><strong>$75^\\circ$</strong></td><td>0.259</td><td><strong>0.269</strong></td><td><strong>0.455</strong></td><td>1.69</td></tr>
              <tr><td>$80^\\circ$</td><td>0.174</td><td>0.286</td><td>0.472</td><td>1.65</td></tr>
              <tr><td><strong>$90^\\circ$</strong></td><td>0.000</td><td><strong>0.319</strong></td><td><strong>0.500</strong></td><td>1.57</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
    return `
      <section class="p50-mod-card ${isDone ? "is-done" : ""}">
        <div class="card-head">
          <div class="chip-list">
            <span class="badge badge-amber">模块 4 · 较难大题保底捡步骤分</span>
            <span class="badge badge-ok">15 分钟白捡 8–14 / 24 分</span>
          </div>
          <label class="check-item" style="padding:0;font-weight:700;">
            <input type="checkbox" data-p50-ck="m4" ${isDone ? "checked" : ""} /><span>公式已记牢打卡 (+10分)</span>
          </label>
        </div>
        <h2 class="card-title" style="margin-bottom:6px;">🛡️ 大题 2 & 大题 3：先保底步骤分，再刷 2 道同考法例题冲高分</h2>
        <div class="grid-2">
          <div class="card" style="margin:0;background:var(--bg-elevated);padding:12px 13px;">
            <div class="card-head" style="margin-bottom:6px;">
              <div class="chip-list">
                <span class="badge badge-rf">大题 2 · 第 4 章功放 (12分)</span>
                <span class="badge badge-amber">🆕 今年新考法·无原题</span>
              </div>
              <a href="#/cosine-table" class="btn btn-sm">📊 完整查表器</a>
            </div>
            <div class="banner-amber" style="font-size:12.5px;padding:7px 10px;margin-bottom:8px;">
              <strong>🎯 录音建议掌握程度（20:17–29:10）：至少保底 6–10/12 分。</strong>老师原话“前边导通角算错后边就全错；实在不会把公式写一写，别空着”。务必会算 $\\alpha_0=I_{C0}/I_{cM}$ 查表，后两步哪怕小数算不完，把公式列全代入数即稳吃步骤分。
            </div>
            <ol class="p50-mini-list" style="margin-bottom:4px;">
              <li>算 $\\alpha_0 = I_{C0}/I_{cM}$，在试卷摘录表反查 $\\theta_c$ 并读取 $\\alpha_1$；</li>
              <li>写 $I_{c1m}=I_{cM}\\alpha_1$、<strong>严格写 $P_o = \\frac{1}{2} I_{c1m}^2 R_p$（绝不漏 $\\frac{1}{2}$！）</strong>；</li>
              <li>写 $P_= = V_{CC}I_{C0}$、$\\eta_c = \\frac{P_o}{P_=}\\times 100\\%$（必有 $\\eta_c &lt; 100\\%$）及 $P_c = P_= - P_o$。</li>
            </ol>
            ${renderExampleListFold(bp4 && bp4.examples, "bp4", "大题 2 例题：今年新考法反查 θc + 教材习题 4-5 反证", ch4MiniTable)}
          </div>
          <div class="card" style="margin:0;background:var(--bg-elevated);padding:12px 13px;">
            <div class="card-head" style="margin-bottom:6px;">
              <div class="chip-list">
                <span class="badge badge-rf">大题 3 · 第 6 章包络检波 (12分)</span>
                <span class="badge badge-cyan">🎯 固定4问换数·无原题</span>
              </div>
              <a href="#/big-problems?topic=bp-ch6" class="btn btn-sm">大题实验室 →</a>
            </div>
            <div class="banner-amber" style="font-size:12.5px;padding:7px 10px;margin-bottom:8px;">
              <strong>🎯 录音建议掌握程度（29:10–41:50）：前 2 问必拿满分，全题稳拿 7–10/12 分。</strong>老师原话明说前 2 问求 $f_c, F, m_a$ 是“白给分的题”；第 3 问算 $3\\pi r_d/R$ 去对卷面立方根选项（对不上说明算错），再套 $K_d=\\cos\\theta$ 和 $u_o(t)$ 即可拿高分。
            </div>
            ${circ.envelopeDetectorDiagramHtml ? circ.envelopeDetectorDiagramHtml() : ""}
            <ol class="p50-mini-list" style="margin-bottom:4px;">
              <li><strong>前 2 问纯送分</strong>：$f_c=\\frac{\\omega_c}{2\\pi},\\; F=\\frac{\\Omega}{2\\pi}$；$m_a=\\frac{U_{m\\max}-U_{m\\min}}{U_{m\\max}+U_{m\\min}}$（不用开方直接拿分）；</li>
              <li><strong>后 2 问抄公式+对选项</strong>：$U_{BZ}=0$ 下写 $\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}\\;(\\text{rad})$ 对照卷面立方根参考选项，$K_d=\\cos\\theta$；</li>
              <li>代回写输出式：$u_o(t) = K_d U_{cm}(1 + m_a\\cos\\Omega t)$。</li>
            </ol>
            ${renderExampleListFold(bp6 && bp6.examples, "bp6", "大题 3 例题：AM 表达式型 + 示波器最值反推型")}
          </div>
        </div>
      </section>
    `;
  }

  function renderMod5Choice(allQs, st, isDone) {
    const doneQs = allQs.filter((q) => st.quizProgress[q.id]).length;
    const rightQs = allQs.filter((q) => st.quizProgress[q.id] && st.quizProgress[q.id].isCorrect).length;
    return `
      <section class="p50-mod-card ${isDone ? "is-done" : ""}">
        <div class="card-head">
          <div class="chip-list">
            <span class="badge badge-rf">模块 5 · 选择题主力保底区</span>
            <span class="badge badge-ok">稳拿 26–28 / 30 分</span>
            <span class="badge mono">当前已刷 ${doneQs}/${allQs.length} · 对 ${rightQs}</span>
          </div>
          <label class="check-item" style="padding:0;font-weight:700;">
            <input type="checkbox" data-p50-ck="m5" ${isDone ? "checked" : ""} /><span>刷题达标打卡 (+26分)</span>
          </label>
        </div>
        <h2 class="card-title" style="margin-bottom:6px;">✏️ 选择题白给区 + 第 8 章 1 道混频心算公式</h2>
        <div class="formula-box" style="margin-bottom:10px;">
          <strong>第 8 章第 15 题（唯一非课后原题）3 条心算式：</strong>
          低中频（差频）$f_I = |f_L - f_s|$；高中频（和频）$f_I = f_L + f_s$；高本振（$f_L = f_s + f_I$）时镜像干扰 $f_n = f_s + 2f_I$。
        </div>
        <div class="chip-list">
          <a href="#/drill" class="btn btn-primary btn-sm">📘 去选择知识组背 ${allQs.length} 道课后选择题</a>
          <a href="#/quiz" class="btn btn-sm">✏️ 去课后测验库双乱序抽检</a>
          <a href="#/chapter/ch8" class="btn btn-sm">⚡ 去第 8 章精讲练混频 2 分题</a>
        </div>
      </section>
    `;
  }

  function renderPass50(container) {
    const D = window.HF_DATA || {};
    const store = window.HF_APP.store;
    const st = store.getState();
    const checks = st.pass50Checks || {};
    const { escHtml, fmtRich, gradeBlank, showToast, renderMath } = window.HF_APP.utils;

    const djf = D.drillJudgeFill || {};
    const bpTopics = (D.bigProblems && D.bigProblems.topics) || [];
    const allQs = store.getAllQuestions().filter((q) => q._moduleId !== "quiz_ch8_extra" && (q.type === "single" || q.type === "multi"));
    const repJudges = getAllJudges(djf);
    const repFills = getAllFills(djf);
    const scoreInfo = calcLockedScore(st, repJudges, repFills, allQs);
    const pct = Math.min(100, Math.round((scoreInfo.total / 75) * 100));
    const isSafe = scoreInfo.total >= 50;

    container.innerHTML = `
      <div class="page-head" style="margin-bottom:12px;">
        <div>
          <h1 class="page-title">🎯 必得 50+ 模式（非选择白给板块 + 一页式高 ROI 通关）</h1>
          <p class="page-subtitle">除了选择题，把全卷最简单易学的判断、填空、大题 1/4 套路和大题 2/3 步骤分集中一页，75 分钟冲 68–80 分稳过！</p>
        </div>
        <a href="#/mock-exam" class="btn btn-sm">📝 练完去模考检验</a>
      </div>

      <section class="roi-hero" style="margin-bottom:14px;">
        <div class="card-head" style="margin-bottom:4px;">
          <div>
            <strong style="font-size:16px;">预计已锁定保底分：<span class="mono" style="font-size:22px;color:${isSafe ? "var(--signal-ok)" : "var(--accent-rf)"};">${scoreInfo.total}</span> / 75 分</strong>
            ${isSafe
              ? `<span class="badge badge-ok" style="margin-left:8px;">✓ 已稳过 50+ 安全线！</span>`
              : `<span class="badge badge-amber" style="margin-left:8px;">距 50 分安全线还差 ${50 - scoreInfo.total} 分</span>`}
          </div>
          <span class="muted" style="font-size:12px;">红线 = 50 分稳过线 · 勾选或原地做对自动累计</span>
        </div>
        <div class="p50-meter-wrap">
          <div class="p50-meter-track">
            <div class="p50-meter-fill ${isSafe ? "passed" : ""}" style="width:${pct}%;"></div>
            <div class="p50-meter-line50" title="50分稳过安全线"></div>
          </div>
        </div>
        <div class="chip-list">
          ${MODULES.map((m) => `
            <button type="button" class="btn btn-sm ${checks[m.key] ? "btn-ok active" : ""}" data-p50-ck-btn="${m.key}">
              ${checks[m.key] ? "✓" : "○"} ${escHtml(m.label)} (+${m.score}分)
            </button>
          `).join("")}
        </div>
      </section>

      ${renderMod1Judge(djf, repJudges, st, Boolean(checks.m1))}
      ${renderMod2Fill(repFills, st, Boolean(checks.m2))}
      ${renderMod3BigEasy(bpTopics, Boolean(checks.m3))}
      ${renderMod4BigPartial(bpTopics, Boolean(checks.m4))}
      ${renderMod5Choice(allQs, st, Boolean(checks.m5))}
    `;

    // 事件绑定：保持 <details> 展开态不合拢
    container.querySelectorAll("details[data-p50]").forEach((det) => {
      det.addEventListener("toggle", () => {
        const k = det.dataset.p50;
        if (det.open) openSections.add(k);
        else openSections.delete(k);
        const badge = det.querySelector("summary .badge");
        if (badge) badge.textContent = det.open ? "点击收起 ▲" : "原地展开 ▼";
      });
    });

    container.querySelectorAll("[data-p50-collapse]").forEach((b) => {
      b.addEventListener("click", () => {
        const k = b.dataset.p50Collapse;
        openSections.delete(k);
        const det = container.querySelector(`details[data-p50="${k}"]`);
        if (det) {
          det.open = false;
          const card = det.closest("section") || det;
          if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "instant", block: "start" });
        }
      });
    });

    container.querySelectorAll("[data-p50-cbrt-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.dataset.p50CbrtEx;
        const key = btn.dataset.p50CbrtKey;
        p50CbrtPicked[exId] = key;
        openSections.add("bp6");
        const bp6 = bpTopics.find((t) => t.id === "bp-ch6");
        const ex = bp6 && (bp6.examples || []).find((e) => e.id === exId);
        const opt = ex && (ex.cbrtOptions || []).find((o) => o.key === key);
        if (opt) {
          showToast(opt.isCorrect ? `✓ 匹配正确！θ≈${opt.thetaRad} rad，K_d≈${opt.cosTheta}` : `✕ 未命中：被开方数应再核对 3πr_d/R`, opt.isCorrect ? "ok" : "danger");
        }
        renderPass50(container);
      });
    });

    container.querySelectorAll("[data-p50-ck]").forEach((cb) => {
      cb.addEventListener("change", () => { store.togglePass50Check(cb.dataset.p50Ck); renderPass50(container); });
    });
    container.querySelectorAll("[data-p50-ck-btn]").forEach((b) => {
      b.addEventListener("click", () => { store.togglePass50Check(b.dataset.p50CkBtn); renderPass50(container); });
    });

    container.querySelectorAll("[data-p50-jq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = repJudges.find((x) => x.id === btn.dataset.p50Jq);
        if (!q) return;
        store.recordJudge(q.id, btn.dataset.p50Ja, btn.dataset.p50Ja === q.answer);
        renderPass50(container);
      });
    });

    container.querySelectorAll("[data-p50-fi]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.p50Fi;
        fillDrafts[id] = fillDrafts[id] || {};
        fillDrafts[id][inp.dataset.p50Bk] = inp.value;
      });
    });

    container.querySelectorAll("[data-p50-fchk]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.p50Fchk;
        const it = repFills.find((x) => x.id === id);
        if (!it) return;
        const vals = {};
        container.querySelectorAll(`[data-p50-fi="${id}"]`).forEach((inp) => { vals[inp.dataset.p50Bk] = inp.value; });
        fillDrafts[id] = vals;
        const resMap = {};
        let allOk = true;
        (it.blanks || []).forEach((b) => {
          const g = gradeBlank(b, vals[b.key]);
          resMap[b.key] = g;
          if (g.status !== "ok") allOk = false;
        });
        fillResults[id] = resMap;
        store.recordFill(it.id, vals, allOk);
        showToast(allOk ? `${id} 规范全对！` : `${id} 有待修正项，请看提示`, allOk ? "ok" : "danger");
        renderPass50(container);
      });
    });

    renderMath(container);
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.pass50 = renderPass50;
})();
