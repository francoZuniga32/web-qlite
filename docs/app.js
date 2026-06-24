import sqlite3InitModule from 'https://cdn.jsdelivr.net/npm/@sqlite.org/sqlite-wasm@3.53.0-build1/dist/index.mjs';

const schemaDef = [
  { name: 'departments', cols: [
    { name: 'id', type: 'INTEGER', pk: true },
    { name: 'name', type: 'TEXT' },
    { name: 'location', type: 'TEXT' }
  ]},
  { name: 'employees', cols: [
    { name: 'id', type: 'INTEGER', pk: true },
    { name: 'name', type: 'TEXT' },
    { name: 'department_id', type: 'INTEGER', fk: 'departments.id' },
    { name: 'salary', type: 'REAL' },
    { name: 'hire_date', type: 'TEXT' }
  ]},
  { name: 'customers', cols: [
    { name: 'id', type: 'INTEGER', pk: true },
    { name: 'name', type: 'TEXT' },
    { name: 'city', type: 'TEXT' }
  ]},
  { name: 'orders', cols: [
    { name: 'id', type: 'INTEGER', pk: true },
    { name: 'customer_id', type: 'INTEGER', fk: 'customers.id' },
    { name: 'employee_id', type: 'INTEGER', fk: 'employees.id' },
    { name: 'order_date', type: 'TEXT' },
    { name: 'total', type: 'REAL' }
  ]},
  { name: 'products', cols: [
    { name: 'id', type: 'INTEGER', pk: true },
    { name: 'name', type: 'TEXT' },
    { name: 'category', type: 'TEXT' },
    { name: 'price', type: 'REAL' }
  ]},
  { name: 'order_items', cols: [
    { name: 'order_id', type: 'INTEGER', fk: 'orders.id' },
    { name: 'product_id', type: 'INTEGER', fk: 'products.id' },
    { name: 'quantity', type: 'INTEGER' }
  ]}
];

const ddl = `
CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT, location TEXT);
INSERT INTO departments VALUES (1, 'Engineering', 'New York');
INSERT INTO departments VALUES (2, 'Sales', 'Los Angeles');
INSERT INTO departments VALUES (3, 'Marketing', 'Chicago');
INSERT INTO departments VALUES (4, 'HR', 'Boston');
INSERT INTO departments VALUES (5, 'Finance', 'New York');
INSERT INTO departments VALUES (6, 'IT Support', 'Austin');

CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department_id INTEGER REFERENCES departments(id), salary REAL, hire_date TEXT);
INSERT INTO employees VALUES (1, 'Alice', 1, 85000, '2020-03-15');
INSERT INTO employees VALUES (2, 'Bob', 2, 72000, '2019-07-22');
INSERT INTO employees VALUES (3, 'Charlie', 1, 95000, '2021-01-10');
INSERT INTO employees VALUES (4, 'Diana', 3, 68000, '2022-05-03');
INSERT INTO employees VALUES (5, 'Eve', 2, 78000, '2020-11-19');
INSERT INTO employees VALUES (6, 'Frank', 4, 55000, '2023-02-28');
INSERT INTO employees VALUES (7, 'Grace', 1, 110000, '2018-09-01');
INSERT INTO employees VALUES (8, 'Henry', 5, 92000, '2019-04-12');
INSERT INTO employees VALUES (9, 'Irene', 3, 64000, '2021-08-05');
INSERT INTO employees VALUES (10, 'Jack', NULL, 70000, '2022-12-01');
INSERT INTO employees VALUES (11, 'Karen', 5, 88000, '2020-06-30');
INSERT INTO employees VALUES (12, 'Leo', 2, 95000, '2017-10-05');

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
INSERT INTO customers VALUES (1, 'Acme Corp', 'New York');
INSERT INTO customers VALUES (2, 'Beta Inc', 'Los Angeles');
INSERT INTO customers VALUES (3, 'Gamma LLC', 'Chicago');
INSERT INTO customers VALUES (4, 'Delta Co', 'Houston');
INSERT INTO customers VALUES (5, 'Epsilon Ltd', 'Phoenix');
INSERT INTO customers VALUES (6, 'Zeta Corp', 'Boston');
INSERT INTO customers VALUES (7, 'Eta SA', 'Miami');
INSERT INTO customers VALUES (8, 'Theta Group', 'Seattle');

CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), employee_id INTEGER REFERENCES employees(id), order_date TEXT, total REAL);
INSERT INTO orders VALUES (1, 1, 2, '2023-01-15', 1500.00);
INSERT INTO orders VALUES (2, 2, 5, '2023-02-20', 2300.00);
INSERT INTO orders VALUES (3, 3, 3, '2023-03-10', 800.00);
INSERT INTO orders VALUES (4, 1, 2, '2023-04-05', 3200.00);
INSERT INTO orders VALUES (5, 4, 7, '2023-05-12', 450.00);
INSERT INTO orders VALUES (6, 2, 5, '2023-06-18', 1800.00);
INSERT INTO orders VALUES (7, 5, 1, '2023-07-22', 2750.00);
INSERT INTO orders VALUES (8, 3, NULL, '2023-08-30', 950.00);
INSERT INTO orders VALUES (9, 6, 8, '2023-09-14', 5200.00);
INSERT INTO orders VALUES (10, 7, 4, '2023-10-01', 1200.00);

CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL);
INSERT INTO products VALUES (1, 'Widget A', 'Tools', 10.00);
INSERT INTO products VALUES (2, 'Widget B', 'Tools', 15.00);
INSERT INTO products VALUES (3, 'Gadget X', 'Electronics', 25.00);
INSERT INTO products VALUES (4, 'Gadget Y', 'Electronics', 35.00);
INSERT INTO products VALUES (5, 'Accessory Z', 'Parts', 5.00);
INSERT INTO products VALUES (6, 'Widget C', 'Tools', 12.00);
INSERT INTO products VALUES (7, 'Gadget Z', 'Electronics', 50.00);
INSERT INTO products VALUES (8, 'Component W', 'Parts', 8.00);

CREATE TABLE order_items (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), quantity INTEGER);
INSERT INTO order_items VALUES (1, 1, 10);
INSERT INTO order_items VALUES (1, 3, 5);
INSERT INTO order_items VALUES (2, 2, 8);
INSERT INTO order_items VALUES (2, 4, 4);
INSERT INTO order_items VALUES (3, 1, 3);
INSERT INTO order_items VALUES (4, 3, 12);
INSERT INTO order_items VALUES (4, 5, 20);
INSERT INTO order_items VALUES (5, 2, 2);
INSERT INTO order_items VALUES (6, 4, 6);
INSERT INTO order_items VALUES (7, 1, 15);
INSERT INTO order_items VALUES (7, 3, 8);
INSERT INTO order_items VALUES (8, 5, 10);
INSERT INTO order_items VALUES (9, 6, 25);
INSERT INTO order_items VALUES (9, 7, 10);
INSERT INTO order_items VALUES (9, 8, 30);
INSERT INTO order_items VALUES (10, 1, 5);
INSERT INTO order_items VALUES (10, 4, 2);
`;

let db;

function renderSchema() {
  const el = document.getElementById('schema-tree');
  el.innerHTML = schemaDef.map(t => {
    const colsHtml = t.cols.map(c => {
      let label = c.name;
      const mods = [];
      if (c.pk) mods.push('<span class="col-pk">PK</span>');
      if (c.fk) mods.push(`<span class="col-fk">FK→${c.fk}</span>`);
      mods.push(`<span class="col-type">${c.type}</span>`);
      if (mods.length) label += ' ' + mods.join(' ');
      return '<div>' + label + '</div>';
    }).join('');
    return `<div class="schema-table-wrap">
      <h3 onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('.arrow').classList.toggle('collapsed')">
        <span class="arrow">▼</span> ${t.name}
      </h3>
      <div class="schema-table">${colsHtml}</div>
    </div>`;
  }).join('');
}

function updateStatus(text, cls) {
  const s = document.getElementById('status');
  s.textContent = text;
  s.className = cls || '';
}

async function initDB() {
  const sqlite3 = await sqlite3InitModule();
  db = new sqlite3.oo1.DB(':memory:');
  db.exec({ sql: ddl });
  updateStatus('✓ Listo (' + sqlite3.version.libVersion + ')', 'ready');
  document.getElementById('loading').classList.add('hidden');
}

const $ = id => document.getElementById(id);

function escapeHtml(v) {
  if (v === null || v === undefined) return '<span class="null-val">NULL</span>';
  const s = String(v);
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderResults(columns, rows) {
  const info = $('result-info');
  const tableEl = $('results-table');
  const errorEl = $('error-display');
  errorEl.style.display = 'none';

  if (!columns || columns.length === 0) {
    info.textContent = 'Consulta ejecutada. ' + (rows ? rows.length + ' fila(s) afectada(s).' : '');
    tableEl.innerHTML = '';
    return;
  }

  info.textContent = rows.length + ' fila(s) retornada(s)';

  let html = '<table><thead><tr>';
  for (const col of columns) {
    html += '<th>' + escapeHtml(col) + '</th>';
  }
  html += '</tr></thead><tbody>';
  for (const row of rows) {
    html += '<tr>';
    for (const col of columns) {
      html += '<td>' + escapeHtml(row[col]) + '</td>';
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  tableEl.innerHTML = html;
}

function showError(msg) {
  const errorEl = $('error-display');
  errorEl.textContent = msg;
  errorEl.style.display = 'block';
  $('results-table').innerHTML = '';
  $('result-info').textContent = '';
}

async function runQuery(sql) {
  const errorEl = $('error-display');
  errorEl.style.display = 'none';

  if (!sql.trim()) return;

  try {
    const trimmed = sql.trim().toUpperCase();
    const isSelect = trimmed.startsWith('SELECT') || trimmed.startsWith('WITH') ||
                     trimmed.startsWith('PRAGMA') || trimmed.startsWith('EXPLAIN');

    if (isSelect) {
      const rows = [];
      db.exec({
        sql: sql,
        rowMode: 'object',
        resultRows: rows
      });
      const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
      renderResults(columns, rows);
    } else {
      db.exec({ sql: sql });
      $('result-info').textContent = 'Consulta ejecutada correctamente.';
      $('results-table').innerHTML = '';
    }
  } catch (e) {
    showError(e.message);
  }
}

$('btn-run').addEventListener('click', () => {
  runQuery($('sql-editor').value);
});

$('sql-editor').addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runQuery($('sql-editor').value);
  }
});

$('btn-clear').addEventListener('click', () => {
  $('sql-editor').value = '';
  $('results-table').innerHTML = '';
  $('result-info').textContent = '';
  $('error-display').style.display = 'none';
});

document.querySelectorAll('.btn-example').forEach(btn => {
  btn.addEventListener('click', () => {
    $('sql-editor').value = btn.dataset.sql;
    runQuery(btn.dataset.sql);
  });
});

renderSchema();
initDB().catch(e => {
  updateStatus('Error: ' + e.message, 'error');
  document.getElementById('loading').classList.add('hidden');
});
