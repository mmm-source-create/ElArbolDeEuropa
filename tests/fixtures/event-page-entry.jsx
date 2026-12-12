import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import EventPage from '../../src/features/public/EventPage.jsx';
export const renderEvent = (data, locale) => renderToStaticMarkup(<EventPage data={data} locale={locale}/>);
