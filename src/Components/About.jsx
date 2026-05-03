export default function About() {
  return (
    <>
      <div className="hr"></div>
      <section className="sec">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">Who I am</div>
          <div className="sec-title">About <em>me</em></div>
        </div>

        <div className="about-layout">
          <div className="about-card reveal rd1">
            <h3>My story</h3>
            <p>I’m a final-year Computer Science student at Nandha Engineering College, based in Erode, Tamil Nadu. I focus on building practical, real-world applications using full-stack technologies, with a growing interest in AR and 3D experiences through Unity.<br /><br />I started coding in my first year, built my first full-stack application in my second year, and have been consistently developing projects since then. My work spans from scalable web applications to interactive 3D solutions, with an emphasis on usability and real-world impact.</p>
          </div>
          <div className="about-card reveal rd2">
            <h3>Beyond the code</h3>
            <p>When I’m not building projects, I focus on improving my problem-solving and development skills through consistent practice and learning. I’ve solved 150+ problems on LeetCode and actively explore concepts in system design and backend development. I also use Unity to prototype interactive 3D and AR-based applications, applying these skills in practical projects, and I contribute by guiding and supporting juniors in my college coding community.</p>
            <div className="soft-skills">
              <span className="soft-tag">Fast learner</span>
              <span className="soft-tag">Team player</span>
              <span className="soft-tag">Detail-oriented</span>
              <span className="soft-tag">Communication</span>
              <span className="soft-tag">Open source</span>
              <span className="soft-tag">Leadership</span>
              <span className="soft-tag">Game design</span>
            </div>
          </div>
          <div className="about-quote reveal">
            <blockquote>Great software isn't written. It's obsessed over, iterated on, and shipped with purpose — whether it's a web app or an interactive experience.</blockquote>
          </div>
        </div>
      </section>
    </>
  );
}