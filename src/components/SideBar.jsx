import { navItems } from "../assets/data/data";

function SideBar({ activePage, onPageChange , onLogout }) {
    return (
        <aside className="sidebar">
            <h2>
                Admin
            </h2>
            <nav>
                <ul className="nav-list">
                    {navItems.map((item) => (
                        <li key={item.id} className={activePage === item.id ? "nav-item active" : "nav-item"}
                            onClick={() => onPageChange(item.id)}>
                            {item.lable}
                        </li>
                    ))}
                    <li className="nav-item logout" onClick={onLogout}>Logout</li>
                </ul>
            </nav>

        </aside>
    )
}

export default SideBar;