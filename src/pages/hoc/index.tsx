import Counter from "./counter"
import HOC from "./hoc"

const HighOrder = () => {
   return (
      <>
            <h1>High Order Component</h1>
            <br />
            <hr />
            <HOC cmp={Counter} />
            <HOC cmp={Counter} />
            <HOC cmp={Counter} />
      </>
   )
}

export default HighOrder