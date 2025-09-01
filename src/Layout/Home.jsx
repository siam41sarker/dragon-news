import { Outlet } from 'react-router';
import Header from '../Components/Header/Header';
import Headlines from '../Components/Headlines/Headlines';
import LeftLayout from '../Components/LeftLayout/LeftLayout';
import MiddleLayout from '../Components/MiddleLayout/MiddleLayout';
import Navbar from '../Components/Navbar/Navbar';
import RightLayout from '../Components/RightLayout/RightLayout';
const Home = () => {
    return (
        <div>
            <header className="max-w-7xl mx-auto mt-10">
                <Header></Header>
            </header>
            <section className="max-w-7xl mx-auto mt-10">
                <Headlines></Headlines>
            </section>
            <nav className='mx-w-7xl mx-auto mt-5'>
                <Navbar></Navbar>
            </nav>
            <main  className='max-w-7xl mx-auto mt-20 grid md:grid-cols-12 gap-6'>
                <aside className='col-span-3'>
                    <LeftLayout></LeftLayout>
                </aside>
                <aside className='col-span-6'>
                    <MiddleLayout>
                        <Outlet></Outlet>
                    </MiddleLayout>
                </aside>
                <aside className='col-span-3'>
                    <RightLayout></RightLayout>
                </aside>
            </main>
        </div>
    );
}
export default Home;