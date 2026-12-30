import baseCss from '../dist/themes/_base.css';
import cwxCss from '../dist/themes/cyberwuxia.css';
import cwxConfig from '../dist/fields/cyberwuxia.json';
import { mountForm } from '../dist/form.js';

const mergedCss = baseCss + '\n' + String(cwxCss).replace(/@import[^;]+;/g, '');

window.__MZ_JSZ_INLINED__ = {
  theme: 'cyberwuxia',
  css: mergedCss,
  config: cwxConfig,
  mountForm,
};

import('../dist/index.js');
