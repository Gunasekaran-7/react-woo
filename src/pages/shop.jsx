import { Hero } from '../components/hero/hero';
import { Popular } from '../components/popular/popular';
import { Collection } from '../components/collection/collection';
import { Newsletter } from '../components/newsletter/newsletter';
import new_collections from '../products/new_collections';

export const Shop = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Collection collections={new_collections} />
      <Newsletter/>
    </div>
  )
}


 
