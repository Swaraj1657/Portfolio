const heading = /^#{1,6}\s+(.+)$/;
const bullet = /^(?:[-*•]|\d+[.)])\s+(.*)$/;
const tableDivider = /^:?-{2,}:?$/;

function cells(row: string) {
  return row.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^\n*]+\*\*|`[^`\n]+`|<br\s*\/?>)/gi);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    if (/^<br/i.test(part) && part.endsWith(">")) return <br key={index} />;
    return part;
  });
}

export function AnswerText({ text }: { text: string }) {
  const lines = text.split(/\r?\n/).map((line) => line.trim());
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const key = index;
    const line = lines[index++];
    if (!line) continue;

    const title = line.match(heading);
    if (title) {
      blocks.push(<h4 key={key}><Inline text={title[1]} /></h4>);
      continue;
    }

    if (line.includes("|") && lines[index]?.includes("|") && cells(lines[index]).every((part) => tableDivider.test(part))) {
      const columns = cells(line);
      const rows = [];
      index += 1;
      while (lines[index]?.includes("|") && cells(lines[index]).length === columns.length) rows.push(cells(lines[index++]));
      blocks.push(
        <div className="answer-table" key={key} tabIndex={0} role="region" aria-label="Answer table">
          <table>
            <thead><tr>{columns.map((column, col) => <th key={col} scope="col"><Inline text={column} /></th>)}</tr></thead>
            <tbody>{rows.map((row, rowIndex) => (
              <tr key={rowIndex}>{row.map((cell, col) => <td key={col}><Inline text={cell} /></td>)}</tr>
            ))}</tbody>
          </table>
        </div>,
      );
      continue;
    }

    const item = line.match(bullet);
    if (item) {
      const List = /^\d/.test(line) ? "ol" : "ul";
      const items = [item[1]];
      while (lines[index] && bullet.test(lines[index])) items.push(lines[index++].replace(bullet, "$1"));
      blocks.push(<List key={key}>{items.map((entry, itemIndex) => <li key={itemIndex}><Inline text={entry} /></li>)}</List>);
      continue;
    }

    blocks.push(<p key={key}><Inline text={line} /></p>);
  }

  return <div className="answer-prose">{blocks}</div>;
}
