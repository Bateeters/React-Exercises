function Button({btnText, btnLink}) {
    
    function onClickFunction(){
        alert(`${btnText} clicked`);
    }

    return(
        <div>
            <a href={btnLink}><button onClick={onClickFunction}>{btnText}</button></a>
        </div>
    )
}

export default Button