import StatCard from "./StatCard";
import ProductPage from "./ProductPage";
import OrderPage from "./OrderPage";
import WeatherApi from "./WeatherAPI";
import { productsData , OrderData} from "../assets/data/data";

function MainContent({activePage}) {
    if(activePage === "products"){
        return(
        <main className="main">
            <ProductPage />
        </main>)
    }
    if(activePage === "orders"){
        return(
        <main className="main">
            <OrderPage />
        </main>)
    }
     if(activePage === "weatherapi"){
        return(
        <main className="main">
            <WeatherApi />
        </main>)
    }
    const productCount = productsData.length;
    const OrderCount = OrderData.length;
    return (
        <div className="main-content">
            <h2>
                Admin DashBoard
            </h2>
            <div className="card-grid">
                
                <StatCard title="Total Products" value={productCount} />
                <StatCard title="Total Orders" value={OrderCount} />
                <StatCard title="Total Users" value={15} />
                

            </div>

        </div>
    )
}
export default MainContent;









