export const productsData = [
    {
        id: 1,
        name: "Notebook",
        category: "Notebooks",
        price: "18",
        stock: "45",
        active: true,
    },
    {
        id: 2,
        name: "Gel Pens",
        category: "Pens",
        price: "12",
        stock: "100",
        active: true,
    },
    {
        id: 3,
        name: "Washi Tape",
        category: "Tapes",
        price: "8",
        stock: "0",
        active: false,
    },
    {
        id: 4,
        name: "Stickers Set",
        category: "Stickers",
        price: "5",
        stock: "200",
        active: true,
    },
    {
        id: 5,
        name: "2026 Daily Planner",
        category: "Planners",
        price: "35",
        stock: "10",
        active: true,
    },
    {
        id: 6,
        name: "Clear Pencil Case",
        category: "Cases",
        price: "15",
        stock: "25",
        active: true,
    }
]

export const OrderData = [
    {
        id: "#ORD-001",
        customer: "Rahaf",
        product_id: 1, 
        date: "2026-01-20",
        amount: "18",
        status: "Delivered",
    },
    {
        id: "#ORD-002",
        customer: "Marah",
        product_id: 2,
        date: "2026-01-21",
        amount: "17",
        status: "Pending",
    },
    {
        id: "#ORD-003",
        customer: "Noura",
        product_id: 5,
        date: "2026-01-19",
        amount: "35",
        status: "Shipped",
    },
    {
        id: "#ORD-004",
        customer: "Aisha",
        product_id: 6,
        date: "2026-01-21",
        amount: "15",
        status: "Processing",
    },
    {
        id: "#ORD-005",
        customer: "Layla",
        product_id: 4,
        date: "2026-01-18",
        amount: "24",
        status: "Delivered",
    },
    {
        id: "#ORD-006",
        customer: "Reem",
        product_id: 2,
        date: "2026-01-15",
        amount: "12",
        status: "Cancelled",
    },
    {
        id: "#ORD-007",
        customer: "Aryam",
        product_id: 2,
        date: "2026-01-15",
        amount: "17",
        status: "Processing",
    }
]

export const navItems = [
    {id: "dashboard" , lable: "Dashboard"},
    {id: "products" , lable: "Products"},
    {id: "orders" , lable: "Orders"},
    {id: "users" , lable: "Users"},
    {id: "weatherapi" , lable: "WeatherAPI"},
]