import { useAuth } from "../context/Context";
import { calculateCurrentCaffeineLevel, getCaffeineAmount, timeSinceConsumption } from "../utils";

export default function History(){
    const{globalData}= useAuth()
    return(
    <>
        <div className="section-header">
            <i className="fa-solid fa-timeline" />
            <h2>History</h2>
        </div>
        <p><i>Hover for more information!</i></p>
        <div className="coffee-history">
            {Object.keys(globalData).sort((a,b)=>b-a).map((utcTime,coffeeIndex)=>{
                const timeSinceConsumptin =timeSinceConsumption(utcTime)
                const coffee= globalData[utcTime]
                const caffine = getCaffeineAmount[coffee.name]
                const remaining =calculateCurrentCaffeineLevel({
                    [utcTime]:coffee 
                })
                const summary =`${coffee.name} | ${timeSinceConsumptin} | ${caffine} | ${remaining} |  ${coffee.cost}`
                return(
                    
                    <div title={summary}key={coffeeIndex}>
                        <i className="fa-solid fa-mug-hot"/>
                    </div>
                )
            })}
        </div>
    
    </>
    )
}