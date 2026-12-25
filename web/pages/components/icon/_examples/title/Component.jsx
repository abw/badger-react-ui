import React from 'react'
import { Icon } from '@/src/index'

const Component = () =>
/* START */
  <div className="flex gap-2 x2">
    <Icon name="trash" title="Delete"/>
    <Icon name="circle check-shrink=6" aria-label="Completed"/>
  </div>
/* END */

export default Component
