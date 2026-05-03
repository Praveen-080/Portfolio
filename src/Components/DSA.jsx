export default function DSA() {
  const heat = [
    1,1,2,2,1,1,3,2,1,2,4,2,1,3,1,1,2,4,1,2,2,3,1,1,4,2,1,2,3,1,2,4,1,1,3,2,2,4,1,2,3,1,1,4,2,1,2,3,2,4,1,1,3,1,2,2,4,1,3,2,1,1,4,2,3,1,2,2,4,1
  ];

  return (
    <>
      <div className="hr"></div>
      <section className="sec" id="dsa">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">Proof of problem solving</div>
          <div className="sec-title">Competitive <span className="g">Programming</span></div>
        </div>

        <div className="dsa-layout reveal">
          <div className="dsa-main">
            <div className="dsa-stat">
              <div className="dsa-big" style={{ color: 'var(--a3)' }}>150+</div>
              <div className="dsa-plat">LeetCode</div>
              <div className="dsa-meta">problems solved</div>
            </div>
            <div className="dsa-stat">
              <div className="dsa-big" style={{ color: 'var(--a1)' }}>1508</div>
              <div className="dsa-plat">LeetCode</div>
              <div className="dsa-meta">contest rating</div>
            </div>
            <div className="dsa-stat">
              <div className="dsa-big" style={{ color: 'var(--a2)' }}>Top 48.03%</div>
              <div className="dsa-plat">LeetCode</div>
              <div className="dsa-meta">global rank</div>
            </div>
            <div className="dsa-stat">
              <div className="dsa-big" style={{ color: 'var(--a4)' }}>🏅 1</div>
              <div className="dsa-plat">LeetCode </div>
              <div className="dsa-meta">badge earned</div>
            </div>
          </div>
          <div className="dsa-side">
            <div className="streak-card">
              <div className="streak-num">47</div>
              <div className="streak-label">Day streak 🔥</div>
              <div className="streak-sub">Daily LeetCode practice</div>
            </div>
            <div className="heat-card">
              <div className="heat-top">
                <span className="heat-title">ACTIVITY — LAST 70 DAYS</span>
              </div>
              <div className="heat-grid">
                {heat.map((v, i) => (
                  <div key={i} className={`hc${v ? ` l${v}` : ''}`}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
