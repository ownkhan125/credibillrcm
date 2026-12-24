/*
  One claim in the sample weekly report table (styles/report.css). On phones
  and tablets each row turns into a small card; `labels` are the column
  names shown next to each value there.

  Usage: <ReportRow labels={[...]} claim="CLM-9082" payer="Aetna" codes="99204" billed="$310.00" status="Paid" action="..." turnaround="6 days" />
*/
export default function ReportRow({ labels, claim, payer, codes, billed, status, action, turnaround }) {
  const values = [claim, payer, codes, billed, status, action, turnaround];
  const classes = ["report-claim", "", "", "report-billed", "report-status", "report-action", ""];

  return (
    <tr className="report-row" data-build="fill">
      {values.map((value, index) => (
        <td key={labels[index]} data-label={labels[index]} className={classes[index] || undefined}>
          {value}
        </td>
      ))}
    </tr>
  );
}
