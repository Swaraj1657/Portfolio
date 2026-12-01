export type PortfolioArtKind = "storage" | "hersafezone" | "desert" | "research" | "medisafe" | "certverify" | "complynt";

export function artForProject(slug: string): PortfolioArtKind {
  if (slug === "skylock") return "storage";
  if (slug === "hersafezone" || slug === "medisafe" || slug === "certverify" || slug === "complynt") return slug;
  return "desert";
}

export function PortfolioArt({ kind }: { kind: PortfolioArtKind }) {
  if (kind === "storage") {
    return (
      <svg className="archive-diagram" viewBox="0 0 480 270" aria-hidden="true">
        <path d="M25 47h430m-430 176h430M54 24v222m372-222v222" stroke="#91a28c" opacity=".24" strokeDasharray="3 6" />
        <g fill="none" stroke="#a9ba95" strokeWidth="1.5" strokeLinecap="round">
          <path d="M133 77h71l29 55m-100 0h100m-100 54h71l29-54m83 0h30" />
        </g>
        {[58, 114, 170].map((y, index) => (
          <g key={y} transform={`translate(50 ${y})`}>
            <rect width="84" height="34" rx="3" fill="#34453a" stroke="#8ba389" />
            <text x="14" y="22" className="archive-diagram-text" fill="#e0e7ce">CHUNK {index + 1}</text>
          </g>
        ))}
        <rect x="233" y="100" width="83" height="63" rx="5" fill="#70816a" stroke="#b4bd9a" />
        <text x="274" y="127" textAnchor="middle" className="archive-diagram-text" fill="#f1edda">JAVA NIO</text>
        <text x="274" y="145" textAnchor="middle" className="archive-diagram-text" fill="#f1edda">MERGE</text>
        <path d="M346 105v51c0 15 83 15 83 0v-51" fill="#34433a" stroke="#93a78e" />
        <ellipse cx="387.5" cy="105" rx="41.5" ry="12" fill="#4e6554" stroke="#a6b89b" />
        <path d="M346 129c0 15 83 15 83 0" fill="none" stroke="#93a78e" />
        <text x="388" y="152" textAnchor="middle" className="archive-diagram-text" fill="#e0e7ce">DISK</text>
        <circle cx="233" cy="132" r="4.5" fill="#d6bc7a" />
        <circle cx="346" cy="132" r="4.5" fill="#d6bc7a" />
      </svg>
    );
  }

  if (kind === "hersafezone" || kind === "medisafe") {
    const medicine = kind === "medisafe";
    return (
      <svg className="archive-diagram" viewBox="0 0 480 270" aria-hidden="true">
        <g fill="none" stroke="#a2705e" opacity=".54" strokeWidth="2">
          <path d="M25 66h88l34 52h188l62 48h58M25 185h68l55-46h148l94-60h65M85 31l60 92v71l-56 50M321 31l-6 70 32 53v90" />
          <path d="M25 105h68l22 33m235-40 44-34h61M25 222h114m222-15h94" strokeDasharray="5 7" />
        </g>
        <rect x="170" y="32" width="139" height="205" rx="20" fill="#55423a" stroke="#6b5548" strokeWidth="3" />
        <rect x="179" y="44" width="121" height="178" rx="13" fill="#eee1c7" />
        <path d={medicine ? "M197 84h84m-84 16h53m-53 55h83m-83-12h59" : "M189 83h24l14 35h63m-104 21 35-5 13-26m19-42v30l33 18m-20 23v65m-77-25 49-19 49 18"} fill="none" stroke="#b6a998" strokeWidth="2" />
        <circle cx="240" cy="116" r="30" fill="#ab6b55" opacity=".15" />
        <circle cx="240" cy="116" r="19" fill="#ab6b55" opacity=".2" />
        {medicine ? <path d="M224 123a10 10 0 0 1 0-14l12-12a10 10 0 0 1 14 14l-12 12a10 10 0 0 1-14 0zm5-19 14 14" fill="#92a77d" stroke="#425e50" strokeWidth="2" /> : <><path d="M226 108a14 14 0 0 1 28 0c0 9-14 22-14 22s-14-13-14-22z" fill="#9e5b4b" /><circle cx="240" cy="108" r="5" fill="#f2e4c7" /></>}
        <rect x="196" y="167" width="88" height="32" rx="5" fill={medicine ? "#42614f" : "#9c5948"} />
        <text x="240" y="188" textAnchor="middle" className="archive-diagram-text" fill="#fff0d7">{medicine ? "REMINDERS" : "SOS"}</text>
        <path d="M225 53h30m-24 176h18" stroke="#87685a" strokeLinecap="round" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === "certverify" || kind === "complynt") {
    const certificate = kind === "certverify";
    return (
      <svg className="archive-diagram" viewBox="0 0 480 270" aria-hidden="true">
        <path d="M29 47h422M29 223h422M64 30v209m353-209v209" fill="none" stroke="#e6e0c9" strokeOpacity=".3" strokeDasharray="4 6" />
        <rect x="83" y="61" width="314" height="149" rx="9" fill="#e9e0c9" stroke="#cfbba0" strokeWidth="2" />
        <path d="M91 61h299a7 7 0 0 1 7 7v20H83V69a8 8 0 0 1 8-8Z" fill={certificate ? "#50665a" : "#744b44"} />
        <text x="104" y="80" className="archive-diagram-text" fill="#f0e4cf">{certificate ? "DOCUMENT REVIEW" : "COMPLAINT QUEUE"}</text>
        <path d="M104 107h111m-111 17h79m-79 17h106m-106 17h94m-94 17h62" stroke="#857e6a" strokeWidth="4" strokeLinecap="round" opacity=".7" />
        <path d="M233 105v83" stroke="#c6b79b" />
        {[109, 138, 167].map((y, index) => <g key={y}><rect x="253" y={y} width="123" height="18" rx="3" fill={index === 1 ? "#d7b987" : "#c0ccb0"} /><path d={`M264 ${y + 9}h54`} stroke="#66765d" strokeLinecap="round" /></g>)}
      </svg>
    );
  }

  const research = kind === "research";
  return (
    <svg className="archive-diagram" viewBox="0 0 480 270" aria-hidden="true">
      <path d="M28 220h424M28 51h424" stroke="#a4b2a5" strokeOpacity=".45" strokeDasharray="3 6" />
      {[[43, 38], [96, 57], [150, 76]].map(([x, y], index) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 68 121 0l182 67-121 74z" fill={index === 2 ? "#b7af7d" : index === 1 ? "#819c93" : "#566d6e"} stroke="#ced0aa" strokeWidth="1.3" />
          <path d="m0 68 74-42 26 29-22 44zm121-68 80 29-58 35-43-9-26-29zm182 67-121 74-104-42 65-35 62 12 33-33z" fill={index === 2 ? "#936850" : "#496363"} opacity=".83" />
          <path d="m62 80 68-39 53 16-43 28 30 17m-102-61 48 7 84 28 57-21m-90 76-22-19-43 1" fill="none" stroke="#e7dab0" strokeOpacity=".65" strokeWidth="1.5" />
        </g>
      ))}
      <path d="M50 30h86m257 210h42" stroke="#d4bc85" strokeLinecap="round" />
      <text x="52" y="26" className="archive-diagram-text" fill="#e7dfc6">{research ? "SAR / OPTICAL / MASK" : "IMAGE / LABEL / OVERLAY"}</text>
    </svg>
  );
}
