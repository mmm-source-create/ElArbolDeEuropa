import '../../src/features/public/tables/all.js';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import EventPage, {EventsIndexPage} from '../../src/features/public/EventPage.jsx';
export const renderEvent = (data, locale) => renderToStaticMarkup(<EventPage data={data} locale={locale}/>);
export const renderEventsIndex = (data, locale) => renderToStaticMarkup(<EventsIndexPage data={data} locale={locale}/>);
