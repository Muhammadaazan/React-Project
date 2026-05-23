import React from 'react';
import { 
  ShoppingBag, 
  ChevronDown, 
  Search, 
  User, 
  Heart, 
  ShoppingCart 
} from 'lucide-react';
import './Components.css';

function Header (){
    return(
        <>
        <div className='offer'>
            <div className='left-area'>Free</div>
            <div className='right-area'></div>
        </div>
        </>
    )
}
export default Header;