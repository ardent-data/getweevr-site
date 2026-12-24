import type {ReactNode} from 'react';
import type {Props} from '@theme/Availability';

const labels: Record<string, string> = {workload: 'Workload only'};

export default function Availability({level}: Props): ReactNode {
  if (!Object.hasOwn(labels, level)) {
    throw new Error(
      `Unknown availability "${level}". Expected one of: ${Object.keys(labels).join(', ')}.`,
    );
  }
  return <span className="wv-availability">{labels[level]}</span>;
}
