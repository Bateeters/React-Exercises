function Greeting({display}) {
    return(
        <div>
            <h2>{display.greeting}</h2>
            <h3>{display.additional}</h3>
        </div>
    )
}

export default Greeting