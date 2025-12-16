import { Search, AlertTriangle } from "react-feather"

const EmptyComponent = ({ title, body, button, type = 'empty' }) => {
    const icon = type === 'error' ? <AlertTriangle size={35} color="#dc3545" /> : <Search size={35} color="#268457" />;
    const titleColor = type === 'error' ? "#dc3545" : "#268457";

    return (
        <div className="no-data-message text-center mt-5">
            {icon}
            <h1 className='mt-1' style={{
                color: titleColor,
                fontSize:'30px',
                backgroundSize: '15% 8px', 
                backgroundImage: `linear-gradient(to left, transparent 0%, ${titleColor} 200%)`,
                backgroundPosition: 'bottom',
                backgroundRepeat: 'no-repeat'
            }}>
                {title}
            </h1>
            <p className='mb-3 mt-2' style={{fontSize:'20px'}}>{body}</p>
            {button}
        </div>
    );
}

export default EmptyComponent;
