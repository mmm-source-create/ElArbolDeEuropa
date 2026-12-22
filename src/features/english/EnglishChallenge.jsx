import Breadcrumbs from '../../components/Breadcrumbs.jsx';
import {useEffect,useMemo} from 'react';
import '../../styles/app.css';
import Desafio from '../desafio/Desafio.jsx';
import {PERSONAS} from '../../data/personas.js';
import {applyEnglishPersonPresentation} from './v6/atlasPresentation.js';
import {applyChallengeRobots} from '../desafio/visibility.js';

export default function EnglishChallenge() {
  const people=useMemo(()=>applyEnglishPersonPresentation(PERSONAS),[]);
  useEffect(()=>applyChallengeRobots(),[]);
  return <main className="desafio-page-main"><Breadcrumbs locale="en" items={[{label:'Home',href:'/en'},{label:'Challenge'}]}/><Desafio personas={people} locale="en"/></main>;
}
