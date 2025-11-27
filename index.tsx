
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { AtomApp } from './App';

const rootElement = document.getElementById('root');
if (rootElement) {
  new AtomApp(rootElement);
}