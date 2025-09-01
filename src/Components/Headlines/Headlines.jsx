import Marquee from 'react-fast-marquee';
import { Link } from 'react-router';
const Headlines = () => {
    return (
        <div>
            <section className='flex gap-5 bg-[#f3f3f3] py-6 px-4 mt-8'>
                <p className='py-2 px-6 bg-[rgba(215,32,80,1)] text-white poppins text-lg'>Latest</p>
                <Marquee pauseOnHover speed={100}>
                    <Link className='poppins text-lg text-[#403F3F]' to="/news">Match Highlights: Germany vs Spain — as it happened, all the key moments and goals</Link>
                    <Link className='mx-4 poppins text-lg text-[#403F3F]' to="/news">Match Highlights: Germany vs Spain — as it happened, all the key moments and goals</Link>
                    <Link className='mx-4 poppins text-lg text-[#403F3F]' to="/news">Match Highlights: Germany vs Spain — as it happened, all the key moments and goals</Link>
                </Marquee>
            </section>
        </div>
    );
}

export default Headlines;