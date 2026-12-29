// The Europe scene brings the political map of every year. It is requested when the reader goes towards its button,
// not on every visit to the tree.
export const loadEuropeYearView = () => import('./EuropeYearView.jsx');
export const prepareEurope = () => { loadEuropeYearView().catch(() => {}); };
