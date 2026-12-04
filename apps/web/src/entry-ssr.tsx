import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticApp } from './App';
import { PRERENDER_ROUTES, SITE_URL, getRouteSeo } from './lib/seo';

export { PRERENDER_ROUTES, SITE_URL, getRouteSeo };

export function render(url: string): string {
  return renderToString(React.createElement(StaticApp, { location: url }));
}
