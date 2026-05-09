import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

function Order() {

    return (
      <>     
      <section >
        <form>
          <div className='input-content'>
          <label>Customer Name :</label>       
          <input type="text" name="customername" required/>    
          <label> Phone No:</label>
          <input type="number" name="ph" required />   
          </div>
        </form>

      </section> 
      </>
    )
}export default Order