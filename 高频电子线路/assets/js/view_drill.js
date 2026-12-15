// 视图 4：📘 选择题知识组速记（纯选择题 · 15 组 + 6 独立单点，原地折叠记忆）
(function () {
  function renderDrill(container, params) {
    const qc = window.HF_DATA.quizClusters || {};
    const allCls = qc.clusters || [];
    const regularCount = qc.regularClusters || allCls.filter((c) => c.groupType !== "solo").length || 15;
    const soloQCount = allCls.filter((c) => c.groupType === "solo").reduce((acc, c) => acc + (c.questionIds || []).length, 0);
    const totalQ = qc.totalQuestions || 76;

    container.innerHTML = `
      <div class="page-head" style="margin-bottom:12px;">
        <div>
          <h1 class="page-title">📘 选择题知识组速记（${totalQ} 道纯选择题 · ${regularCount} 组 + ${soloQCount} 单点）</h1>
          <p class="page-subtitle">只含纯选择题（单选/多选，0 判断题）：先背每组红线与一句秒记，原地展开对应题记牢知识点</p>
        </div>
        <div class="chip-list">
          <a href="#/quiz" class="btn btn-sm">✏️ 去原刷题库双乱序抽检</a>
          <a href="#/pass50" class="btn btn-primary btn-sm">🎯 去 50+ 模式练判断/填空</a>
        </div>
      </div>
      <div id="drill-body"></div>
    `;

    const bodyEl = container.querySelector("#drill-body");
    if (window.HF_APP.drillChoice) {
      window.HF_APP.drillChoice.render(bodyEl, container, params);
    }
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.drill = renderDrill;
})();
