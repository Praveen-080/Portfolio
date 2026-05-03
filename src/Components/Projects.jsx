export default function Projects() {
  return (
    <>
      <div className="hr"></div>
      <section className="sec" id="projects">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">What I've shipped</div>
          <div className="sec-title">Featured <em>Projects</em></div>
        </div>

        <div className="projects-grid">
          <div className="proj-card featured reveal">
            <div>
              <div className="proj-meta">
                <div className="proj-badges"><span className="pbadge pb-live">● Live</span><span className="pbadge pb-feat">Featured</span></div>
                <div className="plinks"><a href="https://sakthifishproject.netlify.app/" className="plink">↗</a><a href="#" className="plink">&lt;/&gt;</a></div>
              </div>
              <div className="proj-num">01</div>
              <div className="proj-title"> Sakthi Fish Market — Online Ordering Platform</div>
              <div className="proj-desc">Developed a web-based fish market platform where users can browse products and place orders online. 
        Implemented frontend UI with backend integration and real-time data handling using Firebase.</div>
              <div className="tech-row">
                <span className="tchip">React</span><span className="tchip">Node.js</span>
                <span className="tchip">Firebase</span><span className="tchip">Netlify</span>
              </div>
            </div>
            <div className="proj-visual">
              <div className="pv-bar"><div className="pv-dot"></div><div className="pv-dot"></div><div className="pv-dot"></div></div>
              <div className="pv-line" style={{ width: '90%' }}></div>
              <div className="pv-line med"></div>
              <div className="pv-line short"></div>
              <div className="pv-block">
                <div className="pv-cell accent"></div><div className="pv-cell"></div>
                <div className="pv-cell"></div><div className="pv-cell accent"></div>
              </div>
              <div className="pv-metric">
                <span className="pv-mlabel">ACTIVE USERS</span>
                <span className="pv-mval">200+</span>
              </div>
            </div>
          </div>

          <div className="proj-card unity-proj reveal rd3">
            <div className="proj-meta">
              <div className="proj-badges"><span className="pbadge pb-unity">🎮 Unity</span><span className="pbadge pb-done">Live</span></div>
              <div className="plinks"><a href="https://restaurant-management-sy-17ce6.web.app" className="plink">↗</a></div>
            </div>
            <div className="proj-num">02</div>
            <div className="proj-title">AR-Based Restaurant Menu Application</div>
            <div className="proj-desc">Developed an AR-based restaurant menu application using Unity and AR Foundation.</div>
            <div className="tech-row">
              <span className="tchip tc-unity">Unity</span><span className="tchip">C#</span>
              <span className="tchip">FireBase</span>
            </div>
          </div>

          <div className="proj-card reveal rd1">
            <div className="proj-meta">
              <div className="proj-badges"><span className="pbadge pb-wip">⚡ Building</span></div>
              <div className="plinks"><a href="#" className="plink">&lt;/&gt;</a></div>
            </div>
            <div className="proj-num">03</div>
            <div className="proj-title"> Smart Inventory Management System — IoT</div>
            <div className="proj-desc">Developed an IoT-based inventory system to monitor stock levels in real-time.

            </div>
            <div className="tech-row"><span className="tchip">IoT</span><span className="tchip">Sensors</span><span className="tchip">Microcontroller</span></div>
          </div>

          <div className="proj-card reveal rd2">
            <div className="proj-meta">
              <div className="proj-badges"><span className="pbadge pb-wip">⚡ Building</span></div>
              <div className="plinks"><a href="https://github.com/Praveen-080/YOLO-Based-Human-Pose-Detection" className="plink">&lt;/&gt;</a></div>
            </div>
            <div className="proj-num">04</div>
            <div className="proj-title">YOLO Object Detection — Computer Vision Project</div>
            <div className="proj-desc"> Developed an object detection system using YOLO for real-time detection. 
      Implemented model inference and visualized detection results using Python and OpenCV.</div>
            <div className="tech-row"><span className="tchip">Python</span><span className="tchip">YOLO</span><span className="tchip">OpenCV</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
