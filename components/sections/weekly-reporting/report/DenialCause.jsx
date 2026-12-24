/*
  One denial cause with its share as a bar that fills on scroll
  (styles/report.css), then the fix we put in place.
  `share` is a number from 0 to 100.

  Usage: <DenialCause title="Timely Filing Limit Exceeded" share={8} detail="8% of total denials (144 claims)" fix="..." />
*/
export default function DenialCause({ title, share, detail, fix }) {
  return (
    <li className="denial-cause neu-raised" data-build="card">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="heading-5">{title}</h3>
        <p className="denial-cause-detail">{detail}</p>
      </div>
      <span className="denial-cause-track neu-inset-sm" aria-hidden="true">
        <span className="denial-cause-bar" style={{ width: `${share}%` }}>
          <span className="denial-cause-fill" data-build="bar" />
        </span>
      </span>
      <p className="denial-cause-fix">
        <span className="denial-cause-fix-label">CrediBill Fix:</span> {fix}
      </p>
    </li>
  );
}
