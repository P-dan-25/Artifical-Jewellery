import { useState } from "react"
import Banner from "../Components/Banner"
import OurCategories from "../Components/OurCategories"
import ProductCatWise from "../Components/ProductCatWise"

function Product()
{
    const header_text="Products"
    const [cat,setCat]=useState("All")
    return(
        <div>
            <Banner header_text={header_text}/>
            <OurCategories cat={cat} setCat={setCat}/>
            <ProductCatWise cat={cat}/>
        </div>
    )
}
export default Product