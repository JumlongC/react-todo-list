import { SyncLoader } from "react-spinners"

const Spinner = ({ loading }) => {
  return (
      <SyncLoader color="lightgray" loading={loading} size={10} cssOverride={{margin: "48px", textAlign: "center"}} />
  )
}
export default Spinner