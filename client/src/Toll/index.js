import React from 'react'
import './index.css'
const Toll = () => {
  return (
      <div className='toll'>
       <div >
      <h1>Toll Management System</h1>
         <p>Welcome to our Toll Management System. We strive to provide efficient and seamless toll services for various
            types of vehicles. Our system is designed to manage toll transactions, track usage, and generate insightful
            reports. Whether you're a toll operator or a user, we aim to enhance your experience with our user-friendly
            platform.</p>
        <h3>Total Amount Or TAKA=13,100</h3>
       <p>Daily amount = </p>
        <p> Monthly amount = </p>  
    
  
   
        <h2>Vehicles</h2>
        <table>
            <thead>
                <tr>
                    <th>Vehicle Type</th>
                    <th>Toll Amount (TAKA)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Motorcycle</td>
                    <td class="amount">50.00</td>
                </tr>
                <tr>
                    <td>Low-weight Vehicles CJ</td>
                    <td class="amount">550.00</td>
                </tr>
                <tr>
                    <td>Low-weight Vehicles MP</td>
                    <td class="amount">600.00</td>
                </tr>
                <tr>
                    <td>Mini Bus 31</td>
                    <td class="amount">750.00</td>9
                </tr>
                <tr>
                    <td>Mini Bus 32</td>
                    <td class="amount">1000.00</td>
                </tr>
                <tr>
                    <td>Truck LT5T</td>
                    <td class="amount">1000.00</td>
                </tr>
                <tr>
                    <td>Medium Truck 58</td>
                    <td class="amount">1250.00</td>
                </tr>
                <tr>
                    <td>Medium Truck 11</td>
                    <td class="amount">1600.00</td>
                </tr>
                <tr>
                    <td>Truck 3AXEL</td>
                    <td class="amount">2000.00</td>
                </tr>
                <tr>
                    <td>Trailer 1</td>
                    <td class="amount">3000.00</td>
                </tr>
                <tr>
                    <td>Trailer 2</td>
                    <td class="amount">4000.00</td>
                </tr>
               
            </tbody>
        </table>
    </div>
    
    <footer>
        <p>&copy;Toll Management System 2025</p>
    </footer>

    </div>
  )
}

export default Toll
