import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Order() {

    return (
      <>     
      <section >
        <form>
          <label>Customer Name :</label>       
          <input type="text" name="customername" required/>         
        </form>
      </section> 
      </>
    )
}export default Order