import baseCss from '../dist/themes/_base.css';
import manfanCss from '../dist/themes/manfan.css';
import manfanConfig from '../dist/fields/manfan.json';
import { mountForm } from '../dist/form.js';

const mergedCss = baseCss + '\n' + String(manfanCss).replace(/@import[^;]+;/g, '');

window.__MZ_JSZ_INLINED__ = {
  theme: 'manfan',
  css: mergedCss,
  config: manfanConfig,
  mountForm,
};

import('../dist/index.js');
