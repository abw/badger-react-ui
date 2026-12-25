import React from 'react'
import { Icon } from '@/src/index'

const Component = () =>
/* START */
  <div className="flex gap-8 large">
    <div>
      <div>
        <Icon
          path="M32,256L992,256M800,96L992,256L800,416"
          width={1024}
          type="line"
        /> Wide icon
      </div>
      <div>
        <Icon name="check"/> Square icon
      </div>
    </div>
    <div>
      <div>
        <Icon
          path="M32,256L992,256M800,96L992,256L800,416"
          width={1024}
          type="line"
          fixedWidth
        /> Wide icon
      </div>
      <div>
        <Icon name="check" fixedWidth/> Square icon
      </div>
    </div>
  </div>
/* END */

export default Component
