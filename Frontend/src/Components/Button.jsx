import './Button.css'

export default function Button({ text, icon, onClick }) {
    return (
        <>
            <button onClick={onClick} type="Submit">
                {icon && <div className='icon'>
                    <span>{icon}</span>
                </div>}
                <div className='text'>
                    {text}
                </div>
            </button>
        </>
    )
}