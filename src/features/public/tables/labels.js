// The English labels of the Spanish vocabulary.
import labels from '../../../generated/englishLabelsRuntime.json' with {type: 'json'};
export default value => labels[value] || value;
