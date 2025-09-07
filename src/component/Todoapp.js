import React, { Component } from 'react'
import "./Todoapp.css"
export default class Todoapp extends Component {
  state={
    input:"",
    items:[]
  }
  handleChange=(event)=>{
    this.setState({
      input:event.target.value
    })

  }
  storeItems= ()=>{
    const{input}=this.state;
const allitems=this.state.items;
allitems.push(input);
this.setState({
  items:allitems
})
  }
   deleteItem = (index) => {
   const allitems=this.state.items;
   allitems.splice(index,1) ;
   this.setState({
    items:allitems
   })
   
  }
  render() {
    const {input,items}=this.state;
    
    return (
      <div className='todo-container'>
<h1>Todoapp</h1>
<div className='input-a'onSubmit={this.storeItems}>
<input type='text' value={input }onChange={this.handleChange} placeholder='Enter Items Here.....'/>
<button onClick={this.storeItems}>add</button>
</div>
<ul>{items.map((data,index)=>(
  <li key={index}>{data}<i class="fa-solid fa-trash-can" onClick={() => this.deleteItem(index)}></i></li>
))}

</ul>

      </div>
    )
  }
}
