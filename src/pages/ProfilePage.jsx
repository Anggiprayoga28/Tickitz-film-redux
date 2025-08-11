import { useState } from 'react';
import { ProfileCard, ProfileForm } from '../components/ProfileComponents';
import OrderHistory from '../components/OrderHistory';
import Sponsor from '../data/Sponsor';
import { DateData, TimeData, LocationData } from '../DB/DataSet'
import { Svg } from '../data/Svg';
const dataSet = [
    {
        svg: Sponsor[0].svg(),
        cinema: '',
        category: 'PG-13',
        tgl: DateData[0],
        jam: TimeData()[0],
        seats: 'C7, C8, C9',
        title: 'Step Mom: Home Coming 2',
        used: true,
        paid: true,
        total: '30',
        barCode: Svg.barCode(),
        count: '3'
    },
    {
        svg: Sponsor[0].svg(),
        cinema: '',
        category: 'PG-13',
        tgl: DateData[0],
        jam: TimeData()[0],
        seats: 'C7, C8, C9',
        title: 'Step Mom: Home Coming 2',
        used: true,
        paid: true,
        total: '30',
        barCode: Svg.barCode(),
        count: '3'
    },
]


const ProfilePage = () => {
    const [click, setClick] = useState(false)
    const [active, setActive] = useState('details')
    console.log(active)
    return (
        <>
            <div className=" md:hidden justify-between w-screen flex pt-8">
                <button onClick={() => setActive('details')} className={`text-center w-full pb-5 text-xl border-blue-600 ${active == 'details' && 'border-b-2  text-blue-600'}`}>Details Account</button>
                <button onClick={() => setActive('order')} className={`text-center w-full pb-5 text-xl border-blue-600 ${active == 'order' && 'border-b-2  text-blue-600'}`}>Order History</button>
            </div>
            <section id="PROFILE" className={` ${active == 'details' ? 'flex' : 'hidden'} relative flex-col items-center px-8 bg-gray-100 md:flex-row md:items-start`}>
                <ProfileCard setClick={setClick} />
                <div id="bg2" onClick={() => setClick(!click)}
                    className={`${click ? 'block' : 'hidden'} bg-black/50 backdrop-blur-lg absolute w-full h-[120%]`}></div>
                <ProfileForm onclick={click} />
            </section>
            <section
                id="ORDER"
                className={`${active === 'order' ? 'flex' : 'hidden'
                    } px-4 py-8 bg-gray-100 flex-col gap-4`}
            >
                {dataSet.map((data, i) => (
                    <OrderHistory
                        key={i}
                        svg={data.svg}
                        cinema={data.cinema}
                        tgl={data.tgl}
                        jam={data.jam}
                        seats={data.seats}
                        title={data.title}
                        statusTicket={data.used}
                        statusPayment={data.paid}
                        total={data.total}
                        barCode={data.barCode}
                        category={data.category}
                        count={data.count}
                    />
                ))}
            </section>

        </>
    )
};

export default ProfilePage;