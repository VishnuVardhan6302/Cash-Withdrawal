// Write your code here
import './index.css'

const DenominationItem = props => {
  const {itemDetails, clicking} = props
  const {value} = itemDetails

  const clicked = () => {
    clicking(value)
  }

  return (
    <li className="values">
      <button className="button" type="button" onClick={clicked}>
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
