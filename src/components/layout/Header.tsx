import {
  Logo,
  Dollar,
  Events,
  ShoppingBag,
  SpinWheel,
  Exchange,
  Search,
  DownArrow,
  Plus,
  Notification,
  World,
  OrebiteMainLogo,
} from "../../../public/assets/icons/icons";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex py-4 px-6 border-b items-center ">
        
        {/* right wing */}
      <div className="flex gap-4 justify-start items-center " >
         <Image src={Logo} alt="Logo" height={40} width={45} />
         <div className="flex flex-col justify-end items-end ">
<Image src={OrebiteMainLogo} alt="Orebite Main Logo" />
      <div className="font-mono text-[15px] text-[#D61D64]">~Wallet</div>
         </div>
         <div>
            <Image src={Exchange} alt="Exchange"  />
         </div>
      </div>

{/* left side */}
      <div className="flex items-center gap-8 justify-end w-full">
        <div className="flex items-center gap-4">
        {/* search */}
<div className="flex h-10 w-[558px] max-w-[758px] items-center gap-[10px] rounded-[4px] border-[1px] border border-[#2D2F33] px-[10px]">
<Image src={Search} alt="Search" />

  <input
    type="search"
    placeholder="Search"
    className="w-full bg-transparent text-[16px] font-[700] outline-none"
  />
</div>
{/* depositte button */}
    <div className=" flex">
      <button className="gradient-border hidden items-center gap-2 rounded-l-lg px-3 py-[10px] text-sm font-semibold xl:flex">
        <span className="grid size-5 place-items-center rounded-full bg-[#f7931a] text-[15px] rotate-12 font-bold text-white">
          <Image src={Dollar} alt="BTC" width={12} height={12} />
        </span>

        <span className="font-mono">0.0021780</span>
<Image src={DownArrow} alt="Down Arrow" width={12} height={12} />


      </button>

      <button className="flex items-center gap-1 rounded-r-lg bg-[#D61D64] px-3 py-[10px] text-sm font-semibold text-white transition-colors ">
<Image src={Plus} alt="Plus" width={12} height={12} />
        <span className="text-[16px] font-[700]">Deposit</span>
      </button>
    </div>

{/* events */}
    <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#3b1d4e] to-[#7b1f45] px-3 py-[10px] text-sm font-semibold ">
<Image src={Events} alt="Events" width={16} height={16} />
      <p className="text-[16px] font-[700]">
        
        Events
        </p>
    </button>
</div>
    {/* icons */}
    <div className="flex items-center gap-4">

    <Image src={ShoppingBag} alt="Shop" width={20} height={20} />
    <Image src={SpinWheel} alt="Spin Wheel" width={20} height={20} />
<div className="relative flex cursor-pointer" title="Notifications">
  <Image
    src={Notification}
    alt="Notification"
    width={20}
    height={20}
    />

  <div className="absolute gap-[1px]  -top-2  flex h-3 min-w-4 items-center justify-center rounded-[10px] bg-[#D61D64] px-1 text-[9px] font-medium leading-none text-white">
    99
    <Image src={Plus} alt="plus" width={5} height={4} />
  </div>
</div>

{/* language */}
  <button className="flex items-center gap-2 rounded-lg  border-[#36363666] bg-[#36363666] px-[10px] py-[10px] text-sm font-semibold ">
<Image src={World} alt="World" width={16} height={16} />
      EN
<Image src={DownArrow} alt="Down Arrow" width={12} height={12} />
    </button>
{/* profile */}

<div className ="flex items-center gap-2 rounded-lg  px-[10px] py-[10px]">

<button className="flex items-center gap-2 rounded-lg border h-[33px] w-[33px] border-[#36363666] bg-[#36363666] px-[18px] py-[18px] ">

</button>
<Image src={DownArrow} alt="Down Arrow" width={12} height={12} />
</div>
    </div>
      </div>
    </header>
  );
}