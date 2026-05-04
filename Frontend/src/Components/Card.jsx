import './Card.css'
export default function card({ icon, cardText, count }) {
    return (
        <>
            <div className="card">
                <div className='left'>
                    {cardText}
                    <div className='num'>
                        {count}
                    </div>
                </div>

                <div className='right'>
                    <div>
                        {icon}
                    </div>
                </div>

            </div>
        </>
    )
}