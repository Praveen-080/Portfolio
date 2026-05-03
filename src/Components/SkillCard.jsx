export default function SkillCard({ icon, name, pct, fill, delay = 'rd1' }) {
  return (
    <div className={`sk-row reveal ${delay}`}>
      <div className="sk-ico">{icon}</div>
      <div className="sk-body">
        <div className="sk-top">
          <span className="sk-name">{name}</span>
          <span className="sk-pct">{pct}%</span>
        </div>
        <div className="sk-bar">
          <div className={`sk-fill ${fill}`} data-w={pct}></div>
        </div>
      </div>
    </div>
  );
}
