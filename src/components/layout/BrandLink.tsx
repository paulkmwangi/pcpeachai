import { Link } from "react-router-dom";

export function BrandLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="pcp-brand" onClick={onClick}>
      <span className="pcp-brand-mark" aria-hidden="true" />
      <span>PcPeach <span className="pcp-brand-ai">AI</span></span>
    </Link>
  );
}
