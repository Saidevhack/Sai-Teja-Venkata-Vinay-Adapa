import ArrowIcon from "./ArrowIcon";
import { resumeUrl } from "../content/portfolio";
import { optionalBoolean, optionalFunction, optionalString } from "./prop-validation";

export default function ResumeLink({ className = "secondary-action", onClick, showIcon = true }) {
  return (
    <a className={`resume-action ${className}`} href={resumeUrl} target="_blank" rel="noopener noreferrer"
      title="View resume in a new tab" onClick={onClick}>
      <span>View resume</span>
      {showIcon && <ArrowIcon direction="diagonal" />}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
ResumeLink.propTypes = { className: optionalString, onClick: optionalFunction, showIcon: optionalBoolean };
