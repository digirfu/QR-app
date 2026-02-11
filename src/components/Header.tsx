const Header = () => {
    return (
        <div className="relative w-screen h-[220px] sm:h-[260px] md:h-[320px] lg:h-[380px] xl:h-[440px]">
            <img
                src="/header-gradient.jpg"
                className="absolute inset-0 w-full h-full object-cover"
                alt="Header"
            />
        </div>
    );
};

export default Header;
