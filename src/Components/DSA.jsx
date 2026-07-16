export default function DSA() {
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

    {/* Problems Solved */}
    <div className="dsa-stat">
      <div className="dsa-big" style={{ color: 'var(--a3)' }}>290+</div>
      <div className="dsa-plat">LeetCode</div>
      <div className="dsa-meta">problems solved</div>
    </div>

    {/* Global Percentile */}
    <div className="dsa-stat">
      <div className="dsa-big" style={{ color: 'var(--a2)' }}>Top 88.89%</div>
      <div className="dsa-plat">LeetCode</div>
      <div className="dsa-meta">global percentile</div>
    </div>

    {/* Contest Rating */}
    <div className="dsa-stat">
      <div className="dsa-big" style={{ color: 'var(--a1)' }}>1379</div>
      <div className="dsa-plat">LeetCode</div>
      <div className="dsa-meta">contest rating</div>
    </div>

    {/* Badges */}
    <div className="dsa-stat">
      <div className="dsa-big" style={{ color: 'var(--a4)' }}>🏅 2</div>
      <div className="dsa-plat">LeetCode</div>
      <div className="dsa-meta">badges earned</div>
    </div>

  </div>
  </div>
      </section>
    </>
  );
}
