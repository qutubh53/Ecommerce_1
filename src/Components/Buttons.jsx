const Buttons = ({btnText, btnClass, btnIconLeft, btnIconRight, onBtnClick, disableBtn, btnType}) => {
  return (
    <button type={btnType} className={`bg-emerald-500 rounded-md uppercase font-semibold text-black cursor-pointer hover:bg-emerald-600 shadow-md shadow-emerald-800 outline-0 ${btnClass}`} onClick={()=> onBtnClick()} disabled={disableBtn}>{btnIconLeft} {btnText} {btnIconRight}</button>
  )
}

export default Buttons