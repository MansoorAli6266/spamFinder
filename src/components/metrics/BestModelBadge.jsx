import { Trophy } from 'lucide-react';
import { Badge } from '../common/Badge';

export const BestModelBadge = ({ label = 'Best model' }) => (
  <Badge tone="primary" icon={Trophy}>
    {label}
  </Badge>
);
