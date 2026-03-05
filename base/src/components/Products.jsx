import ProductsItem from '../data/products'
export default function Products(){
    return(
        <>
            <div className='products'>
                {
                    ProductsItem.map((val)=>(
                        <div className='product'>
                            <img className='img' src={val.image} alt="" />
                            <h1>{val.name}</h1>
                            <p>{val.des}</p>
                            <div className='price'>
                                <p id='op'>{val.oprice}</p>
                                <p id='dp'>{val.dprice}</p>
                            </div>
                            <button className='btn'>Buy now</button>
                        </div>
                    ))
                }
            </div>
        
        </>
    )
}