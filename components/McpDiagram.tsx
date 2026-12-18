export function McpDiagram() {
  return (
    <svg viewBox="0 0 920 560" role="img" aria-labelledby="mcp-diagram-title mcp-diagram-desc" className="h-auto w-full">
      <title id="mcp-diagram-title">MCP diagnostics architecture</title>
      <desc id="mcp-diagram-desc">
        Claude Desktop connects to a FastMCP server, which exposes typed read-only diagnostic tools for Render logs, PostgreSQL, and Redis.
      </desc>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#d99b73" />
        </marker>
        <pattern id="small-grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(243,239,228,0.06)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="920" height="560" fill="url(#small-grid)" />

      <rect x="472" y="54" width="410" height="338" fill="none" stroke="#d99b73" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.8" />
      <text x="496" y="84" fill="#d99b73" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="2">
        READ-ONLY BOUNDARY
      </text>

      <g>
        <rect x="42" y="170" width="176" height="122" fill="#f3efe4" stroke="#111611" strokeWidth="2" />
        <rect x="54" y="184" width="34" height="6" fill="#bd5f3d" />
        <text x="58" y="224" fill="#111611" fontFamily="Georgia, serif" fontSize="24" fontWeight="600">AI Assistant</text>
        <text x="58" y="250" fill="#4f554e" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1.5">CLAUDE DESKTOP</text>
        <text x="58" y="274" fill="#6f7169" fontFamily="Arial, sans-serif" fontSize="13">investigation prompt</text>
      </g>

      <path className="diagram-flow" d="M 226 231 L 286 231" fill="none" stroke="#d99b73" strokeWidth="2" markerEnd="url(#arrow)" />

      <g>
        <rect x="294" y="150" width="184" height="162" fill="#132f27" stroke="#d99b73" strokeWidth="2" />
        <rect x="310" y="166" width="42" height="6" fill="#d99b73" />
        <text x="310" y="209" fill="#f3efe4" fontFamily="Georgia, serif" fontSize="25" fontWeight="600">FastMCP</text>
        <text x="310" y="235" fill="#f3efe4" opacity="0.72" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1.5">MCP SERVER</text>
        <text x="310" y="267" fill="#f3efe4" opacity="0.58" fontFamily="Arial, sans-serif" fontSize="13">typed tool registry</text>
        <text x="310" y="289" fill="#f3efe4" opacity="0.58" fontFamily="Arial, sans-serif" fontSize="13">structured responses</text>
      </g>

      <path className="diagram-flow" d="M 486 231 L 536 231" fill="none" stroke="#d99b73" strokeWidth="2" markerEnd="url(#arrow)" />

      <g>
        <rect x="544" y="114" width="142" height="202" fill="#f3efe4" stroke="#111611" strokeWidth="2" />
        <text x="562" y="145" fill="#111611" fontFamily="Georgia, serif" fontSize="22" fontWeight="600">Diagnostic</text>
        <text x="562" y="171" fill="#111611" fontFamily="Georgia, serif" fontSize="22" fontWeight="600">tools</text>
        <line x1="562" y1="190" x2="668" y2="190" stroke="#111611" opacity="0.18" />
        <text x="562" y="219" fill="#4f554e" fontFamily="ui-monospace, monospace" fontSize="11">get_render_logs()</text>
        <text x="562" y="247" fill="#4f554e" fontFamily="ui-monospace, monospace" fontSize="11">inspect_postgres()</text>
        <text x="562" y="275" fill="#4f554e" fontFamily="ui-monospace, monospace" fontSize="11">inspect_redis()</text>
      </g>

      <path className="diagram-flow" d="M 694 164 L 736 164" fill="none" stroke="#d99b73" strokeWidth="2" markerEnd="url(#arrow)" />
      <path className="diagram-flow" d="M 694 216 L 736 216" fill="none" stroke="#d99b73" strokeWidth="2" markerEnd="url(#arrow)" />
      <path className="diagram-flow" d="M 694 268 L 736 268" fill="none" stroke="#d99b73" strokeWidth="2" markerEnd="url(#arrow)" />

      <g fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1">
        <rect x="744" y="132" width="112" height="50" fill="#1e241f" stroke="#f3efe4" strokeOpacity="0.25" />
        <text x="764" y="162" fill="#f3efe4">RENDER</text>
        <rect x="744" y="190" width="112" height="50" fill="#1e241f" stroke="#f3efe4" strokeOpacity="0.25" />
        <text x="758" y="220" fill="#f3efe4">POSTGRES</text>
        <rect x="744" y="248" width="112" height="50" fill="#1e241f" stroke="#f3efe4" strokeOpacity="0.25" />
        <text x="772" y="278" fill="#f3efe4">REDIS</text>
      </g>

      <g>
        <line x1="90" y1="405" x2="830" y2="405" stroke="#f3efe4" strokeOpacity="0.14" />
        <text x="90" y="442" fill="#f3efe4" opacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1.6">01 / TYPED INPUTS</text>
        <text x="330" y="442" fill="#f3efe4" opacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1.6">02 / READ-ONLY ACCESS</text>
        <text x="610" y="442" fill="#f3efe4" opacity="0.55" fontFamily="ui-monospace, monospace" fontSize="12" letterSpacing="1.6">03 / STRUCTURED CONTEXT</text>
        <text x="90" y="488" fill="#f3efe4" opacity="0.72" fontFamily="Georgia, serif" fontSize="24">The assistant can inspect production signals without receiving permission to mutate them.</text>
      </g>
    </svg>
  );
}
