import WithIcons from '@/components/Icon/WithIcons'
import { classes } from '@/src/utils/classes'
import { buttonKeyDown } from '@/src/utils/events'
import { extract } from '@abw/badger-utils'
import { DetailsSummaryProps } from './types'

// This isn't a <button> because the summary can contain elements that aren't
// allowed in one, and so that it doesn't get the styles for buttons
const DetailsSummary = ({
  summary,
  summaryClass,
  isOpen,
  toggleOpen,
  detailsSummaryClass='summary',
  summarySpanClass='summary-text',
  ...props
}: DetailsSummaryProps) =>
  <div
    role="button"
    tabIndex={0}
    aria-expanded={isOpen}
    onClick={toggleOpen}
    onKeyDown={buttonKeyDown(toggleOpen)}
    className={classes(detailsSummaryClass, summaryClass)}
  >
    <WithIcons
      text={summary}
      spanText
      spanClass={summarySpanClass}
      {...extract(props, /^(icon|text)/)}
    />
  </div>

export default DetailsSummary

