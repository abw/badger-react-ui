import React from 'react'
import { Icon } from '@/src/index'

const Component = () =>
/* START */
  <div className="flex gap-2 x2">
    <Icon name="no-such-icon"/>
    <Icon name="no-such-icon.red.fgc-50" fallback="ban"/>
  </div>
/* END */

export default Component
