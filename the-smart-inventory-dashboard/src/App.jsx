import data from './sample.js';

function App() {
  let premProduct = data.filter((data)=>data.price > 10000);
  let elecClearance = data.filter((data)=>data.stock < 5 && data.category == "Electronics");
  return (
    <>
      <h1>Product Dashboard</h1>
      <table border="2px">
        <thead>
          <tr>
            <td>Name</td>
            <td>Category</td>
            <td>Price</td>
            <td>Stock</td>
            <td>Availability Status</td>
          </tr>
        </thead>
        <tbody>
          {data.map((val, index)=>{
            return (
              <tr key = {index} style = {{color : val.stock > 10 ? "green" : val.stock == 0 ? "yellow" : "red"}}>
                <td>{val.name}</td>
                <td>{val.category}</td>
                <td>{val.price}</td>
                <td>{val.stock}</td>
                <td>{val.stock > 10 ? "In Stock" : val.stock == 0 ? "Out of Stock" : "Limited Stock"}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="catalog">
        <h1>Catalog Statistics</h1>
        <h3>Total items in Catelog: {data.length}</h3>
      </div>

      <div className="premProduct">
        <h1>Premium Product</h1>
        <ul>
          {
            premProduct.map((val, index)=>{
              return (
                <li key={index}>{val.name}</li>
              )
            })
          }
        </ul>
      </div>

      <div className="electronicClearance">
        <h1>Electronic CLearnance</h1>
        <ul>
          {
            elecClearance.map((val, index)=>{
              return (
                <li key={index}>{val.name} - Only {val.stock} left</li>
              )
            })
          }
        </ul>
      </div>
    </>
  )
}

export default App
