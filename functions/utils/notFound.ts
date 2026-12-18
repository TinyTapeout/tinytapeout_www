// SPDX-License-Identifier: Apache-2.0
// Copyright (C) 2026, Tiny Tapeout B.V.

import { Context } from './context.js';

export async function notFound(context: Context): Promise<Response> {
  // The asset server answers the 404 page itself with 200; pass its body on with a real 404 so
  // search engines don't index missing pages.
  const page = await context.env.ASSETS.fetch('https://tinytapeout.com/404');
  return new Response(page.body, { status: 404, headers: page.headers });
}
