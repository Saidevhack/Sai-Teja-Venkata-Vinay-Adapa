import ArrowIcon from "./ArrowIcon";
import { resumeUrl } from "../content/portfolio";
import { optionalBoolean, optionalFunction, optionalString } from "./prop-validation";

export default function ResumeLink({ className = "inline-flex items-center justify-center min-h-[44px] px-4 py-[0.8rem] rounded-control bg-raised text-text text-[0.9rem] font-semibold hover:bg-hover transition-colors", onClick, showIcon = true }) {
  return (
    <a className={`inline-flex items-center justify-center gap-2 min-h-[44px] whitespace-nowrap shrink-0 text-[1rem] font-semibold leading-[1.25] [&_svg]:block [&_svg]:shrink-0 ${className}`} href={resumeUrl} target="_blank" rel="noopener noreferrer"
      title="View resume in a new tab" onClick={onClick}>
      <span>View resume</span>
      {showIcon && <ArrowIcon direction="diagonal" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
ResumeLink.propTypes = { className: optionalString, onClick: optionalFunction, showIcon: optionalBoolean };
