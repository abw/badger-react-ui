import { Model }    from '@abw/react-model'
import VisibleState from '@/state/Visible'

export type VisibleContextProps = {
  visible?: boolean
}

export const VisibleContext = Model<
  VisibleContextProps,
  ReturnType<typeof VisibleState>
>(
  ({ visible }) => VisibleState({ visible })
)

export const {
  Provider: VisibleProvider,
  Consumer: VisibleConsumer,
  Use: useVisible
} = VisibleContext

export default VisibleContext