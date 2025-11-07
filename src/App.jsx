import CompanyLogo from "./components/CompanyLogo";
import Feature from "./components/Feature";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PurposeSection from "./components/PurposeSection";

const App = () => {
    return (
        <main className="relative min-h-screen overflow-x-hidden">
            <div className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-linear-to-tr from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-10"></div>
            <div className="overflow-hidden">
                <Navbar />
                <Hero />
                <CompanyLogo />
                <PurposeSection />
                <Feature />
            </div>
        </main>
    );
};

export default App;
