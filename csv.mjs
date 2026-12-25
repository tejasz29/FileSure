export function readCompanies(text) {
  const records = [];
  let record = [];
  let cell = '';
  let quoted = false;
  const source = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < source.length; i += 1) {
    const character = source[i];
    if (character === '"' && quoted && source[i + 1] === '"') {
      cell += '"';
      i += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (!quoted && (character === ',' || character === '\n' || character === '\r')) {
      record.push(cell);
      cell = '';
      if (character !== ',') {
        if (record.some(Boolean)) records.push(record);
        record = [];
        if (character === '\r' && source[i + 1] === '\n') i += 1;
      }
    } else {
      cell += character;
    }
  }
  record.push(cell);
  if (record.some(Boolean)) records.push(record);
  const [columns, ...rows] = records;
  const required = ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr'];
  if (quoted || !columns || !required.every(column => columns.includes(column))
    || !rows.length || rows.some(row => row.length !== columns.length)) {
    throw new Error('The company dataset is invalid.');
  }
  return rows.map(row => Object.fromEntries(columns.map((column, index) => [column, row[index]])));
}
