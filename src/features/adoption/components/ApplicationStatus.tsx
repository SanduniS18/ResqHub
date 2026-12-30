import React from 'react';
import { Badge, getApplicationStatusBadgeVariant } from '../../../components/ui/Badge';
import type { AdoptionApplicationStatus } from '../../../types/adoption.types';

export const ApplicationStatus: React.FC<{ status: AdoptionApplicationStatus }> = ({
  status,
}) => {
  return (
    <Badge variant={getApplicationStatusBadgeVariant(status)} dot>
      {status}
    </Badge>
  );
};
