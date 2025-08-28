 
import newcollection from '../products/new_collections';
import { Items } from '../components/items/items';

export const Newcollection = () => {
  return (
    <div className="newcollections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {newcollection.map((item,i)=>{
            return <Items key={i} data={item}/>
        })}

      </div>
    </div>
  )
}
