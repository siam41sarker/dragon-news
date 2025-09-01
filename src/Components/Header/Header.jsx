import moment from 'moment';
import logo from '../../assets/logo.png'
const Header = () => {
    return (
        <div>
            <section className='flex flex-col items-center'>
                <img src={logo} alt="logo" />
                <p className='mt-5 poppins text-lg text-[#706F6F]'>Journalism Without Fear or Favour</p>
                <p className='mt-[10px] poppins text-xl font-medium text-[#403F3F]'>{moment().format("dddd, MMMM D, YYYY")}</p>
            </section>
        </div>
    );
}

export default Header;