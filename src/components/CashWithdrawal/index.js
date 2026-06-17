// Write your code here
import {Component} from 'react'

import DenominationItem from '../DenominationItem'

import './index.css'

class CashWithdrawal extends Component {
  state = {amount: 2000}

  clicking = value => {
    this.setState(prev => ({amount: prev.amount - value}))
  }

  render() {
    const {amount} = this.state
    const {denominationsList} = this.props
    return (
      <div className="bg_container">
        <div className="card_container">
          <div className="top_section">
            <p className="first">S</p>
            <h1 className="name">Sarah Williams</h1>
          </div>
          <div className="amount_container">
            <p className="description">Your Balance</p>
            <div className="amount_section">
              <p className="amount">{amount}</p>
              <p className="type">In Rupees</p>
            </div>
          </div>
          <h1 className="withdraw">Withdraw</h1>
          <p className="description">CHOOSE SUM (IN RUPEES)</p>
          <ul className="values_container">
            {denominationsList.map(each => (
              <DenominationItem
                clicking={this.clicking}
                itemDetails={each}
                key={each.id}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default CashWithdrawal
