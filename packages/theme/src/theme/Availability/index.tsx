import type {ReactNode} from 'react';
import type {Props} from '@theme/Availability';

const labels: Record<string, string> = {workload: 'Workload only'};

export default function Availability({level}: Props): ReactNode {
  // Frontmatter is unchecked YAML, so the value may not be a string.
  if (typeof level !== 'string' || !Object.hasOwn(labels, level)) {
    throw new Error(
      `Unknown availability ${JSON.stringify(level)}. Expected one of: ${Object.keys(labels).join(', ')}.`,
    );
  }
  return <span className="wv-availability">{labels[level]}</span>;
}
