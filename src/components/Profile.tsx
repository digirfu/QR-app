const Profile = () => {
    return (
        <div className="flex flex-col items-center">
            <div className="w-28 h-28 rounded-full border-4 border-white bg-black overflow-hidden">
                <img
                    src="/Proflie logo.jpg"
                    className="w-full h-full object-cover"
                    alt="Profile"
                />
            </div>
            <h1 className="mt-4 text-white text-2xl font-semibold">Digirfu</h1>
            <p className="text-white/90 text-sm">Business Growth Partner</p>
        </div>
    );
};

export default Profile;
