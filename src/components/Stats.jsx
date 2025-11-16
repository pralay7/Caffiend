import { useAuth } from "../context/Context"
import { calculateCurrentCaffeineLevel,calculateCoffeeStats,statusLevels,getTopThreeCoffees } from "../utils"

function StatCard(props){//lg stands for large
    const{lg, title, children}=props
    return (//children render what is given inside those tags
        <div className={'card stat-card '+(lg ? 'col-span-2':'')}>
                <h4>{title}</h4>
                {children}
                
        </div>
    )
}

export default function Stats(){
    
    const {globalData}= useAuth()
    const stats= calculateCoffeeStats(globalData)
    const caffineLevel=calculateCurrentCaffeineLevel(globalData)
    const warning= caffineLevel< statusLevels['low'].maxLevel? 'low':caffineLevel< statusLevels['moderate'].maxLevel?'moderate':'high'

        return(
        <>
        <div className="section-header">
                <i className="fa-solid fa-chart-simple" />
                <h2>Stats</h2>
            </div>
            <div className="stats-grid">
                <StatCard lg= {true}title='Active caffine Level'>
                    <div className="status">
                        <p><span>{caffineLevel} </span>mg</p>
                        <h5 style={{color:statusLevels[warning].color,background:statusLevels[warning].background}}>{warning}</h5>
                    </div>
                    
                </StatCard>
                <StatCard title='Daily caffine'>
                    <p><span className="stat-text">{stats.daily_caffeine}</span>mg</p>
                </StatCard>
                <StatCard title='Avg # of Coffees'>
                    <p><span className="stat-text">{stats.average_coffees}</span></p>
                </StatCard>
                <StatCard title='Daily cost ($)'>
                    <p>$ <span className="stat-text">{stats.daily_cost}</span></p>
                </StatCard>
                <StatCard title='Total cost ($)'>
                    <p>$ <span className="stat-text">{stats.total_cost}</span></p>
                </StatCard>
            </div>
            <table className="stat-table">
                <thead>
                    <tr>
                        <th>coffee name</th>
                        <th>Number of purchase</th>
                        <th>percentage</th>
                    </tr>
                </thead>
                <tbody>
                    {getTopThreeCoffees(globalData).map((coffee, coffeeIndex) => {
                            return (
                                <tr key={coffeeIndex}>
                                    <td>{coffee.coffeeName}</td>
                                    <td>{coffee.count}</td>
                                    <td>{coffee.percentage}</td>
                                </tr>
                            )
                        })}
                </tbody>

            </table>

        </>
           )    
}
