export default function PipelineDiagram() {
  return (
    <div className="pipeline-box">
      <span className="corner tl"></span>
      <span className="corner tr"></span>
      <span className="corner bl"></span>
      <span className="corner br"></span>
      <div className="pipeline-label mono"># current pipeline</div>
      <svg className="pipeline-svg" viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg">
        <path className="pipe-line" d="M70,40 L155,40"></path>
        <path className="pipe-flow" d="M70,40 L155,40"></path>
        <path className="pipe-line" d="M225,40 L310,40"></path>
        <path className="pipe-flow" d="M225,40 L310,40" style={{ animationDelay: "0.35s" }}></path>
        <path className="pipe-line" d="M40,55 L40,110 L100,145"></path>
        <path className="pipe-flow" d="M40,55 L40,110 L100,145" style={{ animationDelay: "0.7s" }}></path>
        <path className="pipe-line" d="M340,55 L340,110 L280,145"></path>
        <path className="pipe-flow" d="M340,55 L340,110 L280,145" style={{ animationDelay: "1.05s" }}></path>
        <path className="pipe-line" d="M150,155 L250,155"></path>
        <path className="pipe-flow" d="M150,155 L250,155" style={{ animationDelay: "1.4s" }}></path>

        <rect className="pipe-node-box" x="10" y="20" width="60" height="38" rx="3"></rect>
        <text className="pipe-node-text" x="40" y="41" textAnchor="middle">INGEST</text>
        <text className="pipe-sub-text" x="40" y="66" textAnchor="middle">raw sources</text>

        <rect className="pipe-node-box" x="155" y="20" width="70" height="38" rx="3"></rect>
        <text className="pipe-node-text" x="190" y="41" textAnchor="middle">CLEAN</text>
        <text className="pipe-sub-text" x="190" y="14" textAnchor="middle">pandas · pyspark</text>

        <rect className="pipe-node-box" x="310" y="20" width="70" height="38" rx="3"></rect>
        <text className="pipe-node-text" x="345" y="41" textAnchor="middle">TRANSFORM</text>
        <text className="pipe-sub-text" x="345" y="66" textAnchor="middle">feature eng.</text>

        <rect className="pipe-node-box" x="65" y="130" width="70" height="38" rx="3"></rect>
        <text className="pipe-node-text" x="100" y="151" textAnchor="middle">MODEL</text>

        <rect className="pipe-node-box" x="245" y="130" width="70" height="38" rx="3"></rect>
        <text className="pipe-node-text" x="280" y="151" textAnchor="middle">SERVE</text>
        <text className="pipe-sub-text" x="280" y="182" textAnchor="middle">streamlit dashboard</text>

        <circle className="pipe-dot pulse" cx="6" cy="39" r="3"></circle>
        <circle className="pipe-dot pulse" cx="394" cy="39" r="3" style={{ animationDelay: "1s" }}></circle>
      </svg>
    </div>
  );
}
