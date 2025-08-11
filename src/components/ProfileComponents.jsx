import { useSelector } from "react-redux";

export const ProfileInfo = () => {
    const { loggedInUser } = useSelector((state) => state.auth);

    return (
    <div className="border-b border-gray-300 w-full p-14">
        <div className="justify-start w-full flex flex-col items-center">
            <h1 className="text-left w-full">INFO</h1>
            <img
                src={`https://i.pravatar.cc/150?u=${loggedInUser.email}`}
                alt="photo profile"
                className="w-[136px] h-[136px] rounded-full object-cover m-11 shadow-2xl shadow-gray-500"
            />
            <h2 className="font-bold text-xl">Jonas El Rodriguez</h2>
            <p className="mt-4 text-gray-500">Moviegeers</p>
        </div>
    </div>
)}


export const LoyaltyPoints = () => (
    <div className="relative w-full my-8">
        <div className="bg-blue-200 w-[96%] h-[195px] mx-[2%] rounded-3xl"></div>
        <div className="absolute w-full top-0 bg-blue-700 h-[184px] rounded-3xl overflow-hidden text-white text-left pl-8 flex flex-col justify-around">
            <div className="w-52 h-52 rounded-full bg-white/30 absolute -right-22 -top-14"></div>
            <div className="w-52 h-52 rounded-full bg-white/30 absolute -right-12 -top-28"></div>
            <svg className="absolute right-0 top-0" width="83" height="83" viewBox="0 0 63 63" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_47_9753)">
                    <path
                        d="M37.6937 52.7623C37.3651 52.6757 37.0621 52.5115 36.81 52.2836L27.8103 43.9982L15.8736 46.6737C15.4858 46.7613 15.0811 46.7384 14.7057 46.6076C14.3302 46.4767 13.999 46.2431 13.7497 45.9334C13.5004 45.6237 13.343 45.2502 13.2954 44.8555C13.2477 44.4607 13.3118 44.0606 13.4803 43.7004L18.6293 32.6943L12.3726 22.218C12.1793 21.884 12.0806 21.5037 12.0871 21.1178C12.0936 20.732 12.205 20.3552 12.4095 20.0279C12.6262 19.695 12.9319 19.4295 13.2919 19.2615C13.6518 19.0935 14.0517 19.0298 14.4461 19.0776L26.6023 20.5089L34.5758 11.3596C34.8369 11.0576 35.1777 10.8352 35.5593 10.718C35.9409 10.6008 36.3478 10.5934 36.7334 10.6967C37.119 10.8 37.4677 11.0099 37.7395 11.3022C38.0114 11.5945 38.1954 11.9575 38.2705 12.3496L40.6681 24.2558L51.9114 29.0944C52.2768 29.2502 52.5912 29.5053 52.819 29.8308C53.0468 30.1562 53.1788 30.539 53.2 30.9357C53.2134 31.3213 53.1215 31.7034 52.9342 32.0408C52.7469 32.3782 52.4712 32.6582 52.1368 32.8508L41.4802 38.7952L40.4363 50.9013C40.4065 51.3057 40.2616 51.6932 40.0186 52.0179C39.7757 52.3426 39.4449 52.5911 39.0653 52.7339C38.6238 52.8947 38.1415 52.9048 37.6937 52.7623Z"
                        fill="url(#paint0_linear_47_9753)"
                    />
                </g>
                <defs>
                    <linearGradient id="paint0_linear_47_9753" x1="36.7642" y1="10.7049" x2="26.3094" y2="49.7227" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFF6DC" />
                        <stop offset="1" stopColor="#FFC107" />
                    </linearGradient>
                    <clipPath id="clip0_47_9753">
                        <rect width="51" height="51" fill="white" transform="translate(13.1992) rotate(15)" />
                    </clipPath>
                </defs>
            </svg>
            <h2 className="text-3xl">Moviegoers</h2>
            <h2 className="text-4xl">320 <span className="text-xl">points</span></h2>
        </div>
    </div>
);

export const ProgressBar = () => (
    <>
        <h3>180 points become a master</h3>
        <nav className="bg-gray-50 h-6 w-full rounded-xl my-4" style={{ boxShadow: 'inset 0px 3px 8px rgba(128, 128, 128, 0.2)' }}>
            <div className="bg-blue-700 h-full w-[50%] rounded-xl" style={{ boxShadow: 'inset -3px 3px 8px white' }}></div>
        </nav>
    </>
);

// import ProfileInfo from './ProfileInfo';
// import LoyaltyPoints from './LoyaltyPoints';
// import ProgressBar from './ProgressBar';

export const ProfileCard = ({setClick}) => (
    <div className="bg-white w-full h-auto items-center flex flex-col text-center rounded-xl my-8 md:flex-1 md:mt-16 md:rounded-3xl">
        <ProfileInfo />
        <div className="justify-start w-full flex flex-col items-center p-14">
            <h2 className="text-left w-full">Loyalty Points</h2>
            <LoyaltyPoints />
            <ProgressBar />
            <button id="set" onClick={()=> setClick(true)}
            className="h-14 border-2 mt-12 w-full rounded-2xl border-blue-600 md:hidden">
                Edit Profile
            </button>
        </div>
    </div>
);

export const AccountSettings = () => (
    <section className="w-full p-8 flex flex-col gap-4 text-[20px] bg-white rounded-2xl">
        <h1 className="font-bold text-2xl mb-2 md:hidden">Account Settings</h1>
        <h2>Detail Informasi<hr className="mt-2 border-gray-300" /></h2>
        <nav className="md:flex flex-wrap justify-between">
            <div className="my-6 md:w-[48%]">
                <h3 className="text-gray-700 mb-2">First Name</h3>
                <input className="border border-gray-300 rounded-xl py-3 px-8 w-full" type="text" placeholder="Jonas" />
            </div>
            <div className="my-6 md:w-[48%]">
                <h3 className="text-gray-700 mb-2">Last Name</h3>
                <input className="border border-gray-300 rounded-xl py-3 px-8 w-full" type="text" placeholder="Jonas" />
            </div>
            <div className="my-6 md:w-[48%]">
                <h3 className="text-gray-700 mb-2">E-mail</h3>
                <input className="border border-gray-300 rounded-xl py-3 px-8 w-full" type="text" placeholder="Jonas" />
            </div>
            <div className="my-6 md:w-[48%]">
                <h3 className="text-gray-700 mb-2">Phone Number</h3>
                <input className="border border-gray-300 rounded-xl py-3 px-8 w-full" type="text" placeholder="Jonas" />
            </div>
        </nav>
    </section>
);

export const PrivacySettings = () => (
    <section className="w-full p-8 flex flex-col gap-4 text-[20px] bg-white rounded-2xl">
        <h2>Account and Privacy<hr className="mt-2 border-gray-300" /></h2>
        <nav className="md:flex md:justify-between">
            <div className="my-6 md:w-[48%]">
                <h3 className="text-gray-700 mb-2">New Password</h3>
                <input type="password" className="border border-gray-300 rounded-xl py-3 px-8 w-full" placeholder="Write your password" />
            </div>
            <div className="my-6 md:w-[48%]">
                <h3 className="text-gray-700 mb-2">Confirm Password</h3>
                <input type="password" className="border border-gray-300 rounded-xl py-3 px-8 w-full" placeholder="Confirm your password" />
            </div>
        </nav>
    </section>
);

export const ProfileTabs = () => (
    <section className="hidden md:flex px-[5%] rounded-2xl gap-18 bg-white md:w-full">
        <h3 className="py-4 border-b-2 border-blue-600">Account Settings</h3>
        <h3 className="py-4 text-gray-500">Order History</h3>
    </section>
);

export const ProfileForm = ({onclick}) => (
    <div id="bg3" className={`${onclick? 'block' : 'hidden'} absolute bg-white w-[90%] m-[5vw] h-auto items-center flex-col rounded-3xl md:flex md:flex-2 md:relative md:bg-gray-100 md:mr-4 md:gap-14 md:mt-16`}>
        <ProfileTabs />
        <AccountSettings />
        <PrivacySettings />
        <button id="done" className="h-14 border-2 mb-14 w-[80%] mx-[10%] md:w-full rounded-2xl bg-blue-600 text-white font-bold border-blue-600">
            Update Change
        </button>
    </div>
);
