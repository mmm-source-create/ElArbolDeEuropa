// The lockup: the crown in its square with the name and the subtitle in a block of the same height.
// The shapes come from public/brand (scripts/assets/brand_lockup.py); the colours, from the theme.
const WIDTH = {es: 647.05, en: 684.03};

// The square with the crown alone, where the lockup does not fit.
export const SiteMark = () => <svg className="site-mark" viewBox="0 0 100 100" aria-hidden="true"><use href="/brand/lockup-es-claro.svg#mark"/></svg>;

export default function SiteLogo({locale = 'es'}) {
  const file = `/brand/lockup-${locale}-claro.svg`;
  return <svg className="site-logo" viewBox={`0 0 ${WIDTH[locale]} 100`} preserveAspectRatio="xMinYMid slice" style={{'--logo-ratio': WIDTH[locale] / 100}} aria-hidden="true">
    <use href={`${file}#mark`}/>
    <use className="site-logo-name" href={`${file}#name`}/>
    <use className="site-logo-subtitle" href={`${file}#subtitle`}/>
  </svg>;
}
