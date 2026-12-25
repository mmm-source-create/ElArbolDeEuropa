// V13 · Mapas de situación que no salen bien con la regla general (el año de más
// celdas). `anio` fija el año; `con` suma territorios que ese Estado gobernaba y que
// el Atlas guarda aparte; `sin` quita celdas; `nota` explica la suma bajo el mapa.
// En la evolución por años, los territorios de `con` se suman cuando comparten gobernante; con `siempre`, en todos.
export const CASOS_SITUACION = {
  // 1800 mostraba Galitzia y Venecia, y ninguna fecha incluía el Tirol ni Austria Interior.
  'Austria': {anio: 1680, con: ['Austria Interior', 'Carintia', 'Carniola', 'Tirol', 'Austria Anterior'],
    nota: ['con Austria Interior, el Tirol y Austria Anterior', 'with Inner Austria, Tyrol and Further Austria']},
  // 1800 dejaba fuera Brandeburgo, Silesia y las provincias del oeste.
  'Prusia': {anio: 1788, con: ['Brandeburgo', 'Silesia', 'Pomerania', 'Cléveris', 'Mark', 'Ravensberg', 'Frisia Oriental'], sin: ['Rugen'],
    nota: ['con Brandeburgo, Silesia y sus provincias del oeste', 'with Brandenburg, Silesia and its western provinces']},
  // 1800 sumaba el Egipto ocupado por Bonaparte. El reino incluye los señoríos que el Atlas guarda aparte.
  'Francia': {anio: 1788, siempre: true, con: ['Aumale', 'Braine y Roucy', 'Condado de Melgueil', 'Coucy', 'Joigny', 'La Roche-sur-Yon', 'Laval', 'Ligny',
    'Longueville', 'Marle', 'Nemours', 'Obispado de Clermont', 'Paréage de Pamiers', 'Paréage del Gévaudan', 'Sancerre',
    'Señoríos y temporal eclesiástico del Limousin', 'Soissons', 'Temporal del obispado de Albi', 'Temporales de Valence y Die',
    'Temporales episcopales del Languedoc', 'Temporales y señoríos del Vivarais y Velay', 'Tonnerre', 'Ventadour', 'Vizcondado de Thouars',
    'Étampes', 'Nevers', 'Rethel', 'Guisa', 'Orleans']},
  'República francesa': {anio: 1797, siempre: true, con: ['Francia']},
};
