import * as React from 'react';
import { Label } from '@patternfly/react-core';
import { CatalogItemBadge } from '@openshift-console/dynamic-plugin-sdk';
import './CatalogBadges.scss';

type CatalogBadgesProps = {
  badges: CatalogItemBadge[];
};

type LabelColor = 'blue' | 'teal' | 'green' | 'orange' | 'purple' | 'red' | 'orangered' | 'grey' | 'yellow';

const mapBadgeColor = (color?: string): LabelColor | undefined => {
  if (color === 'cyan') return 'teal';
  return color as LabelColor;
};

const CatalogBadges: React.FC<CatalogBadgesProps> = ({ badges }) => (
  <div className="odc-catalog-badges">
    {badges?.map((badge, index) => (
      <Label
        className="odc-catalog-badges__label"
        color={mapBadgeColor(badge.color)}
        icon={badge.icon}
        variant={badge.variant}
        key={index}
      >
        {badge.text}
      </Label>
    ))}
  </div>
);

export default CatalogBadges;
