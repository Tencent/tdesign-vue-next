const fs = require('fs');
const path = require('path');
const camelCase = require('lodash.camelcase');

const DomParser = require('dom-parser');
const parser = new DomParser();

function resolveCwd(...args) {
  args.unshift(process.cwd());
  return path.join(...args);
}

function checkTargetCoverage(name) {
  const list = name.split('/');
  const idx = list.indexOf('mobile-components');
  if (idx === -1 || idx === list.length - 1) {
    return [false, ''];
  }
  return [true, list[idx + 1]];
}

fs.readFile(resolveCwd('coverage/index.html'), 'utf8', (err, html) => {
  if (err) {
    console.log('please execute npm run test:unit-coverage first!', err);
    return;
  }

  if (!err) {
    const dom = parser.parseFromString(html);
    const tds = dom.getElementsByTagName('td');

    const size = 10;
    const groups = Math.ceil(tds.length / size);
    let componentCoverage = [];
    for (let i = 0; i < groups; i++) {
      componentCoverage.push(tds.slice(i * size, (i + 1) * size));
    }

    let resultCoverage = {};
    componentCoverage.forEach((item, index) => {
      const dataVal = item[0].getAttribute('data-value');
      const [valid, targetName] = checkTargetCoverage(dataVal);
      if (valid) {
        const name = dataVal;
        const statements = `${item[2].getAttribute('data-value')}%`;
        const branches = `${item[4].getAttribute('data-value')}%`;
        const functions = `${item[6].getAttribute('data-value')}%`;
        const lines = `${item[8].getAttribute('data-value')}%`;

        const key = camelCase(targetName);
        resultCoverage[key] = {
          statements,
          branches,
          functions,
          lines,
        };
      }
    });

    const finalRes = `export default ${JSON.stringify(resultCoverage)};`;
    fs.writeFileSync(resolveCwd('../site/web/test-coverage.js'), finalRes);
    console.log('successful re-generate coverage');
  }
});
