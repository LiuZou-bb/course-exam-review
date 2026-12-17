// 高频大题规范电路原理图（纯原生离线 SVG，自适应亮/暗护眼主题）
(function () {
  function lcParallelDiagramHtml() {
    return `
      <figure class="card" style="margin:8px 0 10px;padding:10px 12px;background:var(--bg-surface);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          <strong style="font-size:12.5px;color:var(--accent-rf);">📐 考场典型电路图：有负载 LC 并联谐振回路（教材 P20 图 2.2.6）</strong>
          <span class="muted" style="font-size:11.5px;">非理想电感含串联损耗 r₀ → 等效为并联 R₀ 再并 R_L</span>
        </div>
        <svg viewBox="0 0 680 188" width="100%" style="display:block;max-width:680px;margin:0 auto;color:var(--text-primary);" role="img" aria-label="有负载电阻的LC并联谐振回路实际电路与等效电路图">
          <defs>
            <marker id="lc-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--accent-rf)" />
            </marker>
          </defs>
          <!-- 左图 (a) 实际电路 -->
          <g stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="36" y1="30" x2="278" y2="30" />
            <line x1="36" y1="146" x2="278" y2="146" />
            <!-- 电流源 I -->
            <line x1="36" y1="30" x2="36" y2="66" />
            <circle cx="36" cy="88" r="16" />
            <line x1="20" y1="88" x2="52" y2="88" />
            <line x1="36" y1="104" x2="36" y2="146" />
            <line x1="58" y1="68" x2="58" y2="48" stroke="var(--accent-rf)" stroke-width="1.5" marker-end="url(#lc-arr)" />
            <!-- 非理想电感支路：L + 串联内阻 r0 -->
            <line x1="112" y1="30" x2="112" y2="46" />
            <path d="M112,46 C122,46 122,58 112,58 C122,58 122,70 112,70 C122,70 122,82 112,82" />
            <line x1="112" y1="82" x2="112" y2="96" />
            <rect x="105" y="96" width="14" height="32" stroke="var(--signal-danger)" stroke-width="2" fill="var(--signal-danger-soft)" />
            <line x1="112" y1="128" x2="112" y2="146" />
            <!-- 电容 C -->
            <line x1="184" y1="30" x2="184" y2="80" />
            <line x1="168" y1="80" x2="200" y2="80" stroke-width="2.2" />
            <line x1="168" y1="92" x2="200" y2="92" stroke-width="2.2" />
            <line x1="184" y1="92" x2="184" y2="146" />
            <!-- 负载电阻 R_L -->
            <line x1="248" y1="30" x2="248" y2="68" />
            <rect x="241" y="68" width="14" height="38" fill="var(--bg-subtle)" />
            <line x1="248" y1="106" x2="248" y2="146" />
            <!-- 输出端 -->
            <circle cx="278" cy="30" r="3" fill="var(--bg-surface)" />
            <circle cx="278" cy="146" r="3" fill="var(--bg-surface)" />
          </g>
          <g font-size="12" fill="currentColor" font-family="var(--font-sans)">
            <text x="64" y="60" fill="var(--accent-rf)" font-weight="700">İ</text>
            <text x="92" y="68" font-weight="700">L</text>
            <text x="72" y="116" fill="var(--signal-danger)" font-weight="700">r₀(或Q₀)</text>
            <text x="155" y="90" font-weight="700">C</text>
            <text x="218" y="91" font-weight="700">R_L</text>
            <text x="275" y="50" font-size="13">+</text>
            <text x="271" y="92" font-weight="600">U̇o</text>
            <text x="276" y="138" font-size="14">−</text>
            <text x="152" y="172" text-anchor="middle" font-size="12" fill="var(--text-secondary)">(a) 实际电路（电感带内阻 r₀ 或给 Q₀）</text>
          </g>

          <!-- 中间串并等效箭头 -->
          <g>
            <line x1="298" y1="88" x2="352" y2="88" stroke="var(--accent-rf)" stroke-width="2.2" marker-end="url(#lc-arr)" />
            <text x="326" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-rf)">Q₀ ≫ 1</text>
            <text x="326" y="106" text-anchor="middle" font-size="11" fill="var(--text-secondary)">串并等效</text>
          </g>

          <!-- 右图 (b) 等效电路 -->
          <g stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="376" y1="30" x2="646" y2="30" />
            <line x1="376" y1="146" x2="646" y2="146" />
            <!-- 电流源 I -->
            <line x1="376" y1="30" x2="376" y2="66" />
            <circle cx="376" cy="88" r="16" />
            <line x1="360" y1="88" x2="392" y2="88" />
            <line x1="376" y1="104" x2="376" y2="146" />
            <!-- 等效空载谐振电阻 R0（高亮） -->
            <line x1="440" y1="30" x2="440" y2="66" />
            <rect x="432" y="66" width="16" height="42" stroke="var(--signal-danger)" stroke-width="2.2" fill="var(--signal-danger-soft)" />
            <line x1="440" y1="108" x2="440" y2="146" />
            <!-- 理想电感 L -->
            <line x1="504" y1="30" x2="504" y2="62" />
            <path d="M504,62 C514,62 514,76 504,76 C514,76 514,90 504,90 C514,90 514,104 504,104" />
            <line x1="504" y1="104" x2="504" y2="146" />
            <!-- 电容 C -->
            <line x1="564" y1="30" x2="564" y2="80" />
            <line x1="548" y1="80" x2="580" y2="80" stroke-width="2.2" />
            <line x1="548" y1="92" x2="580" y2="92" stroke-width="2.2" />
            <line x1="564" y1="92" x2="564" y2="146" />
            <!-- 外接负载 R_L -->
            <line x1="620" y1="30" x2="620" y2="68" />
            <rect x="613" y="68" width="14" height="38" fill="var(--bg-subtle)" />
            <line x1="620" y1="106" x2="620" y2="146" />
            <circle cx="646" cy="30" r="3" fill="var(--bg-surface)" />
            <circle cx="646" cy="146" r="3" fill="var(--bg-surface)" />
          </g>
          <g font-size="12" fill="currentColor" font-family="var(--font-sans)">
            <text x="414" y="92" fill="var(--signal-danger)" font-weight="700">R₀</text>
            <text x="486" y="88" font-weight="700">L</text>
            <text x="536" y="90" font-weight="700">C</text>
            <text x="590" y="91" font-weight="700">R_L</text>
            <text x="641" y="92" font-weight="600">U̇o</text>
            <text x="515" y="172" text-anchor="middle" font-size="12" fill="var(--signal-danger)" font-weight="600">(b) 等效电路：先算 R₀ = Q₀ω₀L，再并联 Rp = R₀ // R_L</text>
          </g>
        </svg>
      </figure>
    `;
  }

  function envelopeDetectorDiagramHtml() {
    return `
      <figure class="card" style="margin:8px 0 10px;padding:10px 12px;background:var(--bg-surface);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
          <strong style="font-size:12.5px;color:var(--accent-rf);">📐 大信号包络检波原理电路（教材 P209 图 6.5.1）</strong>
          <span class="muted" style="font-size:11.5px;">U_BZ = 0，导通电阻 r_d，并联 RC 负载输出 u_o(t)</span>
        </div>
        <svg viewBox="0 0 460 124" width="100%" style="display:block;max-width:460px;margin:0 auto;color:var(--text-primary);" role="img" aria-label="二极管大信号包络检波原理电路图">
          <g stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <line x1="58" y1="28" x2="170" y2="28" />
            <line x1="196" y1="28" x2="390" y2="28" />
            <line x1="58" y1="98" x2="390" y2="98" />
            <!-- 输入端口 -->
            <circle cx="58" cy="28" r="3" fill="var(--bg-surface)" />
            <circle cx="58" cy="98" r="3" fill="var(--bg-surface)" />
            <!-- 二极管 D -->
            <polygon points="170,18 170,38 194,28" fill="var(--accent-rf-soft)" stroke="var(--accent-rf)" />
            <line x1="196" y1="18" x2="196" y2="38" stroke="var(--accent-rf)" stroke-width="2.2" />
            <!-- 滤波电容 C -->
            <line x1="258" y1="28" x2="258" y2="57" />
            <line x1="242" y1="57" x2="274" y2="57" stroke-width="2.2" />
            <line x1="242" y1="67" x2="274" y2="67" stroke-width="2.2" />
            <line x1="258" y1="67" x2="258" y2="98" />
            <!-- 负载电阻 R -->
            <line x1="334" y1="28" x2="334" y2="46" />
            <rect x="327" y="46" width="14" height="34" fill="var(--bg-subtle)" />
            <line x1="334" y1="80" x2="334" y2="98" />
            <!-- 输出端口 -->
            <circle cx="390" cy="28" r="3" fill="var(--bg-surface)" />
            <circle cx="390" cy="98" r="3" fill="var(--bg-surface)" />
          </g>
          <g font-size="12" fill="currentColor" font-family="var(--font-sans)">
            <text x="52" y="46">+</text>
            <text x="20" y="66" font-weight="700">u_i(t)</text>
            <text x="20" y="81" font-size="10.5" fill="var(--text-secondary)">(AM波)</text>
            <text x="53" y="92">−</text>
            <text x="183" y="13" text-anchor="middle" fill="var(--accent-rf)" font-weight="700">D (r_d, U_BZ=0)</text>
            <text x="228" y="66" font-weight="700">C</text>
            <text x="308" y="66" font-weight="700">R</text>
            <text x="398" y="46">+</text>
            <text x="398" y="66" font-weight="700" fill="var(--signal-ok)">u_o(t)</text>
            <text x="399" y="92">−</text>
          </g>
        </svg>
      </figure>
    `;
  }

  function ratioDiscriminatorDiagramHtml() {
    return `
      <figure class="card" style="margin:8px 0 10px;padding:10px 12px;background:var(--bg-surface);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          <strong style="font-size:12.5px;color:var(--accent-rf);">📐 比例鉴频器核心电路（教材 P280 图 7.6.11，标红三处改动）与 S 曲线</strong>
          <span class="muted" style="font-size:11.5px;">① 并大电容 C₀ · ② D₂ 反接 · ③ 断 d,e 取 u_o</span>
        </div>
        <svg viewBox="0 0 680 210" width="100%" style="display:block;max-width:680px;margin:0 auto;color:var(--text-primary);" role="img" aria-label="比例鉴频器核心电路图与S曲线对照">
          <g stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <!-- 初级回路 L1 C1 -->
            <rect x="16" y="42" width="76" height="122" rx="6" stroke="var(--border-strong)" stroke-dasharray="4 3" fill="var(--bg-subtle)" />
            <line x1="36" y1="62" x2="72" y2="62" />
            <line x1="36" y1="146" x2="72" y2="146" />
            <line x1="36" y1="62" x2="36" y2="98" />
            <line x1="28" y1="98" x2="44" y2="98" stroke-width="2" />
            <line x1="28" y1="108" x2="44" y2="108" stroke-width="2" />
            <line x1="36" y1="108" x2="36" y2="146" />
            <line x1="72" y1="62" x2="72" y2="78" />
            <path d="M72,78 C80,78 80,91 72,91 C80,91 80,104 72,104 C80,104 80,117 72,117 C80,117 80,130 72,130" />
            <line x1="72" y1="130" x2="72" y2="146" />
            <!-- 耦合电容 Cc -->
            <line x1="72" y1="62" x2="72" y2="26" />
            <line x1="72" y1="26" x2="106" y2="26" />
            <line x1="106" y1="18" x2="106" y2="34" stroke-width="2" />
            <line x1="114" y1="18" x2="114" y2="34" stroke-width="2" />
            <line x1="114" y1="26" x2="142" y2="26" />
            <line x1="142" y1="26" x2="142" y2="104" />
            <!-- 次级回路 L2 C2 (a, c, b) -->
            <line x1="114" y1="54" x2="114" y2="74" />
            <path d="M114,74 C106,74 106,89 114,89 C106,89 106,104 114,104 C106,104 106,119 114,119 C106,119 106,134 114,134" />
            <line x1="114" y1="134" x2="114" y2="154" />
            <line x1="114" y1="54" x2="210" y2="54" />
            <line x1="114" y1="154" x2="210" y2="154" />
            <line x1="168" y1="54" x2="168" y2="76" />
            <line x1="160" y1="76" x2="176" y2="76" stroke-width="2" />
            <line x1="160" y1="84" x2="176" y2="84" stroke-width="2" />
            <line x1="168" y1="84" x2="168" y2="154" />
            <!-- 中点抽头 c -> L3 -> d -->
            <line x1="114" y1="104" x2="200" y2="104" />
            <path d="M200,104 C200,96 212,96 212,104 C212,96 224,96 224,104 C224,96 236,96 236,104" />
            <line x1="236" y1="104" x2="288" y2="104" />
            <!-- 上支路 D1 (向右) -->
            <polygon points="210,45 210,63 230,54" fill="var(--accent-rf-soft)" stroke="var(--accent-rf)" />
            <line x1="231" y1="45" x2="231" y2="63" stroke="var(--accent-rf)" stroke-width="2" />
            <line x1="231" y1="54" x2="404" y2="54" />
            <!-- 下支路 ② D2 反接 (向左，标红) -->
            <rect x="200" y="136" width="42" height="36" rx="5" stroke="var(--signal-danger)" stroke-dasharray="3 2" fill="var(--signal-danger-soft)" />
            <polygon points="230,145 230,163 210,154" fill="var(--signal-danger-soft)" stroke="var(--signal-danger)" />
            <line x1="209" y1="145" x2="209" y2="163" stroke="var(--signal-danger)" stroke-width="2.2" />
            <line x1="231" y1="154" x2="404" y2="154" />
            <!-- C3, C4 -->
            <line x1="274" y1="54" x2="274" y2="74" />
            <line x1="264" y1="74" x2="284" y2="74" stroke-width="2" />
            <line x1="264" y1="82" x2="284" y2="82" stroke-width="2" />
            <line x1="274" y1="82" x2="274" y2="124" />
            <line x1="264" y1="124" x2="284" y2="124" stroke-width="2" />
            <line x1="264" y1="132" x2="284" y2="132" stroke-width="2" />
            <line x1="274" y1="132" x2="274" y2="154" />
            <!-- ③ 断开 d, e 取输出 u_o (标红) -->
            <rect x="284" y="88" width="58" height="32" rx="5" stroke="var(--signal-danger)" stroke-dasharray="3 2" fill="var(--signal-danger-soft)" />
            <circle cx="292" cy="104" r="3" fill="var(--bg-surface)" stroke="var(--signal-danger)" />
            <circle cx="334" cy="104" r="3" fill="var(--bg-surface)" stroke="var(--signal-danger)" />
            <!-- 双电阻 R, R 及中点 e -->
            <line x1="337" y1="104" x2="358" y2="104" />
            <line x1="358" y1="54" x2="358" y2="66" />
            <rect x="352" y="66" width="12" height="26" fill="var(--bg-subtle)" />
            <line x1="358" y1="92" x2="358" y2="116" />
            <rect x="352" y="116" width="12" height="26" fill="var(--bg-subtle)" />
            <line x1="358" y1="142" x2="358" y2="154" />
            <!-- ① 大电容 C0 (标红) -->
            <rect x="384" y="64" width="44" height="80" rx="5" stroke="var(--signal-danger)" stroke-dasharray="3 2" fill="var(--signal-danger-soft)" />
            <line x1="404" y1="54" x2="404" y2="98" />
            <line x1="392" y1="98" x2="416" y2="98" stroke="var(--signal-danger)" stroke-width="2.4" />
            <line x1="392" y1="108" x2="416" y2="108" stroke="var(--signal-danger)" stroke-width="2.4" />
            <line x1="404" y1="108" x2="404" y2="154" />
          </g>
          <g font-size="11.5" fill="currentColor" font-family="var(--font-sans)">
            <text x="54" y="159" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">U̇₁(FM)</text>
            <text x="110" y="14" text-anchor="middle" font-size="10.5">Cc</text>
            <text x="150" y="48" font-weight="700">a</text>
            <text x="150" y="168" font-weight="700">b</text>
            <text x="122" y="100" font-weight="700">c</text>
            <text x="218" y="94" text-anchor="middle" font-size="10.5">L₃</text>
            <text x="220" y="40" text-anchor="middle" fill="var(--accent-rf)" font-weight="700">D₁</text>
            <text x="221" y="185" text-anchor="middle" fill="var(--signal-danger)" font-weight="700">② D₂反接</text>
            <text x="253" y="72" font-size="10.5">UC3</text>
            <text x="253" y="144" font-size="10.5">UC4</text>
            <text x="313" y="100" text-anchor="middle" fill="var(--signal-danger)" font-weight="700">u_o</text>
            <text x="313" y="133" text-anchor="middle" fill="var(--signal-danger)" font-size="10.5" font-weight="700">③ 断d,e</text>
            <text x="344" y="83" font-size="10.5">R</text>
            <text x="344" y="133" font-size="10.5">R</text>
            <text x="366" y="48" font-size="10.5">a'</text>
            <text x="366" y="168" font-size="10.5">b'</text>
            <text x="406" y="185" text-anchor="middle" fill="var(--signal-danger)" font-weight="700">① 并大C₀稳UDC</text>
          </g>

          <!-- 右侧：S 曲线极性对比小图 -->
          <g transform="translate(462,18)">
            <rect x="0" y="0" width="204" height="176" rx="8" fill="var(--bg-subtle)" stroke="var(--border-hairline)" />
            <text x="102" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">S 曲线对照（纠偏 P277）</text>
            <!-- 坐标轴 -->
            <line x1="18" y1="94" x2="190" y2="94" stroke="var(--text-muted)" stroke-width="1.3" />
            <line x1="102" y1="30" x2="102" y2="152" stroke="var(--text-muted)" stroke-width="1.3" />
            <!-- 相位鉴频器（二、四象限虚线，2倍幅） -->
            <path d="M24,62 C44,36 66,46 102,94 C138,142 160,152 180,126" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="4 3" />
            <!-- 比例鉴频器（一、三象限实线，半幅正斜率） -->
            <path d="M24,112 C48,130 70,120 102,94 C134,68 156,58 180,76" fill="none" stroke="var(--accent-rf)" stroke-width="2.6" />
            <circle cx="102" cy="94" r="3.2" fill="var(--accent-rf)" />
            <text x="184" y="106" font-size="10.5" fill="var(--text-secondary)">f</text>
            <text x="108" y="38" font-size="10.5" fill="var(--text-secondary)">u_o</text>
            <text x="95" y="107" font-size="10.5" font-weight="700">fc</text>
            <text x="150" y="54" text-anchor="middle" font-size="10.5" fill="var(--accent-rf)" font-weight="700">比例(正S)</text>
            <text x="54" y="42" text-anchor="middle" font-size="10" fill="var(--text-muted)">相位(反相2倍)</text>
            <text x="102" y="167" text-anchor="middle" font-size="10.5" fill="var(--signal-ok)" font-weight="700">f&gt;fc: D1↓ D2↑ ⇒ u_o&gt;0</text>
          </g>
        </svg>
      </figure>
    `;
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.svgCircuits = {
    lcParallelDiagramHtml,
    envelopeDetectorDiagramHtml,
    ratioDiscriminatorDiagramHtml,
  };
})();
