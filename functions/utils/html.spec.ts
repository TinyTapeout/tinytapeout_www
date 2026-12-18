// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2026, Tiny Tapeout B.V.

import { expect, test } from 'vitest';
import { escapeHtml } from './html.js';

test('escapeHtml escapes tags, ampersands and both quote kinds', () => {
  expect(escapeHtml(`<a title='x' href="y">&amp;</a>`)).toBe(
    '&lt;a title=&#39;x&#39; href=&quot;y&quot;&gt;&amp;amp;&lt;/a&gt;',
  );
});
